/*
 * Neapol PWA v10 — bezpieczny import ocen Google z pliku JSON (gm-v1).
 * Nie wykonuje żadnych zapytań sieciowych ani wywołań Google API.
 * Zapisuje wyłącznie gm-v1 oraz kopię poprzedniej wartości gm-v1.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'gm-v1';
  const BACKUP_PREFIX = 'gm-v1-backup-';
  const CARD_ID = 'gm-import-card';
  const STYLE_ID = 'gm-import-style';
  const MAX_FILE_BYTES = 2 * 1024 * 1024;
  const ID_PATTERN = /^[A-Za-z0-9_.:-]{1,100}$/;
  const ALLOWED_STATUS = new Set(['OPERATIONAL', 'CLOSED_TEMPORARILY', 'CLOSED_PERMANENTLY']);

  function isPlainObject(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
  }

  function finiteInRange(value, min, max) {
    return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
  }

  function validateAndNormalize(parsed) {
    if (!isPlainObject(parsed)) {
      throw new Error('Plik musi zawierać obiekt JSON w formacie gm-v1, a nie listę ani tekst.');
    }

    const ids = Object.keys(parsed);
    if (!ids.length) throw new Error('Plik nie zawiera żadnych ocen.');
    if (ids.length > 1000) throw new Error('Plik zawiera zbyt wiele wpisów (maksymalnie 1000).');

    const normalized = {};
    ids.forEach(function (id) {
      if (!ID_PATTERN.test(id)) throw new Error('Nieprawidłowy identyfikator wpisu: ' + id.slice(0, 80));
      const row = parsed[id];
      if (!isPlainObject(row)) throw new Error('Wpis „' + id + '” nie jest obiektem.');
      if (!finiteInRange(row.rating, 0, 5)) throw new Error('Wpis „' + id + '” ma nieprawidłową ocenę.');
      if (!Number.isInteger(row.count) || row.count < 0 || row.count > 1000000000) {
        throw new Error('Wpis „' + id + '” ma nieprawidłową liczbę opinii.');
      }
      if (typeof row.name !== 'string' || !row.name.trim() || row.name.length > 300) {
        throw new Error('Wpis „' + id + '” ma nieprawidłową nazwę.');
      }
      if (typeof row.uri !== 'string' || row.uri.length > 2500 || !/^https?:\/\//i.test(row.uri)) {
        throw new Error('Wpis „' + id + '” ma nieprawidłowy link Google Maps.');
      }
      if (typeof row.status !== 'string' || !ALLOWED_STATUS.has(row.status)) {
        throw new Error('Wpis „' + id + '” ma nieprawidłowy status lokalu.');
      }
      if (!finiteInRange(row.lat, -90, 90) || !finiteInRange(row.lng, -180, 180)) {
        throw new Error('Wpis „' + id + '” ma nieprawidłowe współrzędne.');
      }
      if (!Number.isInteger(row.ts) || row.ts < 0 || row.ts > 9999999999999999) {
        throw new Error('Wpis „' + id + '” ma nieprawidłowy znacznik czasu.');
      }

      normalized[id] = {
        rating: row.rating,
        count: row.count,
        uri: row.uri,
        name: row.name.trim(),
        status: row.status,
        lat: row.lat,
        lng: row.lng,
        ts: row.ts
      };
    });

    return normalized;
  }

  function readCurrent() {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === '') return { raw: null, data: {} };
    let parsed;
    try { parsed = JSON.parse(raw); }
    catch (error) { throw new Error('Obecne dane gm-v1 są uszkodzone. Import przerwany — niczego nie zmieniono.'); }
    if (!isPlainObject(parsed)) throw new Error('Obecne dane gm-v1 mają nieoczekiwany format. Import przerwany.');
    return { raw: raw, data: parsed };
  }

  function mergeRatings(current, incoming) {
    const merged = Object.assign({}, current);
    let added = 0, updated = 0, unchanged = 0, keptNewer = 0;

    Object.keys(incoming).forEach(function (id) {
      const oldRow = merged[id];
      const newRow = incoming[id];
      if (!isPlainObject(oldRow)) {
        merged[id] = newRow;
        added += 1;
        return;
      }
      if (Number.isInteger(oldRow.ts) && oldRow.ts > newRow.ts) {
        keptNewer += 1;
        return;
      }
      const same = oldRow.rating === newRow.rating && oldRow.count === newRow.count &&
        oldRow.uri === newRow.uri && oldRow.name === newRow.name &&
        oldRow.status === newRow.status && oldRow.lat === newRow.lat &&
        oldRow.lng === newRow.lng && oldRow.ts === newRow.ts;
      merged[id] = Object.assign({}, oldRow, newRow);
      if (same) unchanged += 1;
      else updated += 1;
    });

    return { data: merged, added: added, updated: updated, unchanged: unchanged, keptNewer: keptNewer };
  }

  function makeBackupKey() {
    return BACKUP_PREFIX + new Date().toISOString().replace(/[:.]/g, '-');
  }

  function importObject(parsed) {
    const incoming = validateAndNormalize(parsed);
    const current = readCurrent();
    const result = mergeRatings(current.data, incoming);
    const backupKey = current.raw === null ? null : makeBackupKey();

    try {
      if (backupKey) window.localStorage.setItem(backupKey, current.raw);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result.data));
    } catch (error) {
      throw new Error('Nie udało się zapisać danych w pamięci urządzenia. Import przerwany: ' + (error && error.message ? error.message : 'brak miejsca'));
    }

    const check = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    if (!isPlainObject(check) || Object.keys(check).length !== Object.keys(result.data).length) {
      throw new Error('Kontrola zapisu nie powiodła się. Nie zamykaj aplikacji i użyj kopii eksportowej.');
    }

    result.imported = Object.keys(incoming).length;
    result.total = Object.keys(result.data).length;
    result.backupKey = backupKey;
    return result;
  }

  function currentCount() {
    try {
      const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return isPlainObject(value) ? Object.keys(value).length : 0;
    } catch (error) { return 0; }
  }

  function setStatus(root, text, kind) {
    const node = root.querySelector('[data-gm-import-status]');
    if (!node) return;
    node.textContent = text;
    node.className = 'gm-import-status ' + (kind || 'info');
  }

  async function readFile(file) {
    if (!file) throw new Error('Nie wybrano pliku.');
    if (file.size > MAX_FILE_BYTES) throw new Error('Plik jest zbyt duży (maksymalnie 2 MB).');
    const text = await file.text();
    let parsed;
    try { parsed = JSON.parse(text); }
    catch (error) { throw new Error('Wybrany plik nie jest poprawnym JSON-em.'); }
    return parsed;
  }

  async function handleFile(root, input) {
    const file = input.files && input.files[0];
    if (!file) return;
    setStatus(root, 'Sprawdzanie pliku…', 'info');
    try {
      const parsed = await readFile(file);
      const result = importObject(parsed);
      const details = [
        'Zaimportowano ' + result.imported + ' wpisów.',
        'Dodano: ' + result.added + ', zaktualizowano: ' + result.updated + ', bez zmian: ' + result.unchanged + '.',
        result.keptNewer ? 'Zachowano nowsze dane na urządzeniu: ' + result.keptNewer + '.' : '',
        'Łącznie w gm-v1: ' + result.total + '.',
        result.backupKey ? 'Poprzednia wersja ma lokalną kopię bezpieczeństwa.' : 'To był pierwszy import na tym urządzeniu.'
      ].filter(Boolean).join(' ');
      setStatus(root, details, 'ok');
      const reload = root.querySelector('[data-gm-import-reload]');
      if (reload) reload.hidden = false;
      window.dispatchEvent(new CustomEvent('neapol:gm-imported', { detail: result }));
    } catch (error) {
      setStatus(root, error && error.message ? error.message : 'Import nie powiódł się. Niczego nie zmieniono.', 'error');
    } finally {
      input.value = '';
    }
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.gm-import-card{margin:18px 0;padding:16px;border:2px solid #64735f;border-radius:14px;background:#f1f5ef;box-shadow:0 2px 10px rgba(61,78,57,.10)}',
      '.gm-import-card h2{margin:0 0 8px;font-size:19px;color:#3d4e39}',
      '.gm-import-card p{margin:7px 0;line-height:1.4}',
      '.gm-import-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
      '.gm-import-button{appearance:none;border:0;border-radius:10px;padding:12px 14px;font:inherit;font-weight:700;background:#64735f;color:#fff;cursor:pointer}',
      '.gm-import-button.secondary{background:#fff;color:#3d4e39;border:1px solid #64735f}',
      '.gm-import-input{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important}',
      '.gm-import-status{margin-top:10px!important;padding:10px;border-radius:9px;font-size:13px;background:#eef1f5;color:#27313f}',
      '.gm-import-status.ok{background:#e3f3e5;color:#165d2a}',
      '.gm-import-status.error{background:#fde8e7;color:#8b1d18}',
      '.gm-import-note{font-size:12px;color:#5f6874}'
    ].join('');
    document.head.appendChild(style);
  }

  function cardHtml() {
    return [
      '<h2>📥 Import ocen Google z JSON</h2>',
      '<p>Wybierz zapisany plik <code>neapol-google-oceny-gm-v1-….json</code>. Oceny zostaną zapisane lokalnie w tej instalacji PWA.</p>',
      '<p class="gm-import-note"><strong>Bez nowych opłat:</strong> import nie łączy się z Google API. Nie usuwa check-inów, spróbowanych produktów, filtrów, planu ani map. Starszy import nie zastąpi nowszych ocen.</p>',
      '<div class="gm-import-actions">',
      '<label class="gm-import-button">Wybierz i importuj JSON<input class="gm-import-input" type="file" accept="application/json,.json" data-gm-import-file></label>',
      '<button type="button" class="gm-import-button secondary" data-gm-import-reload hidden>Odśwież widok ocen</button>',
      '</div>',
      '<p class="gm-import-status info" data-gm-import-status>Obecnie zapisane wpisy gm-v1: ' + currentCount() + '.</p>'
    ].join('');
  }

  function bindCard(card) {
    if (card.dataset.gmImportBound === '1') return;
    card.dataset.gmImportBound = '1';
    const input = card.querySelector('[data-gm-import-file]');
    const reload = card.querySelector('[data-gm-import-reload]');
    if (input) input.addEventListener('change', function () { handleFile(card, input); });
    if (reload) reload.addEventListener('click', function () { window.location.reload(); });
  }

  function mountStandalone() {
    const host = document.getElementById('gmImportStandalone');
    if (!host) return false;
    host.classList.add('gm-import-card');
    host.innerHTML = cardHtml();
    bindCard(host);
    return true;
  }

  function mountInApp() {
    if (document.getElementById(CARD_ID)) return;
    const view = document.getElementById('view');
    const moreButton = document.querySelector('#bottom [data-page="more"]');
    if (!view || !moreButton || !moreButton.classList.contains('active')) return;
    const card = document.createElement('section');
    card.id = CARD_ID;
    card.className = 'gm-import-card';
    card.innerHTML = cardHtml();
    view.appendChild(card);
    bindCard(card);
  }

  function init() {
    addStyles();
    mountStandalone();
    mountInApp();
    const view = document.getElementById('view');
    if (view && window.MutationObserver) {
      new MutationObserver(function () { mountInApp(); }).observe(view, { childList: true });
    }
    const moreButton = document.querySelector('#bottom [data-page="more"]');
    if (moreButton) moreButton.addEventListener('click', function () { window.setTimeout(mountInApp, 0); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.NeapolGMImport = Object.freeze({
    storageKey: STORAGE_KEY,
    validateAndNormalize: validateAndNormalize,
    mergeRatings: mergeRatings,
    importObject: importObject,
    count: currentCount
  });
}());
