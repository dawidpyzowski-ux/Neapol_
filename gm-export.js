/*
 * Neapol PWA v9 — bezpieczny eksport localStorage['gm-v1'].
 * Ten plik wyłącznie ODCZYTUJE gm-v1. Nie zapisuje, nie usuwa i nie wysyła danych.
 * Nie wykonuje żadnych zapytań do Google API.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'gm-v1';
  const CARD_ID = 'gm-export-card';
  const STYLE_ID = 'gm-export-style';

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function readSnapshot() {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === '') {
      return { ok: false, raw: raw, message: 'W tym magazynie Safari nie ma danych pod kluczem gm-v1.' };
    }

    try {
      const parsed = JSON.parse(raw);
      let count = null;
      if (Array.isArray(parsed)) count = parsed.length;
      else if (parsed && typeof parsed === 'object') count = Object.keys(parsed).length;
      return { ok: true, raw: raw, parsed: parsed, count: count };
    } catch (error) {
      return {
        ok: false,
        raw: raw,
        message: 'Dane gm-v1 istnieją, ale nie są poprawnym JSON-em. Niczego nie zmieniono.'
      };
    }
  }

  function fileName() {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    return 'neapol-google-oceny-gm-v1-' + stamp + '.json';
  }

  function setStatus(root, text, kind) {
    const status = root.querySelector('[data-gm-export-status]');
    if (!status) return;
    status.textContent = text;
    status.className = 'gm-export-status ' + (kind || 'info');
  }

  function refreshStatus(root) {
    const snapshot = readSnapshot();
    if (!snapshot.ok) {
      setStatus(root, snapshot.message, snapshot.raw ? 'warn' : 'error');
      root.querySelectorAll('[data-gm-export-action]').forEach(function (button) {
        button.disabled = true;
      });
      return snapshot;
    }

    const size = new Blob([snapshot.raw]).size;
    const countText = snapshot.count === null ? '' : ' · wpisów na najwyższym poziomie: ' + snapshot.count;
    setStatus(root, 'Dane gotowe do eksportu: ' + size.toLocaleString('pl-PL') + ' B' + countText + '.', 'ok');
    root.querySelectorAll('[data-gm-export-action]').forEach(function (button) {
      button.disabled = false;
    });
    return snapshot;
  }

  function downloadSnapshot(root, raw, name) {
    const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    setStatus(root, 'Plik został przygotowany. Sprawdź folder Pobrane w aplikacji Pliki.', 'ok');
  }

  async function shareOrDownload(root) {
    const snapshot = refreshStatus(root);
    if (!snapshot.ok) return;

    const name = fileName();
    const file = new File([snapshot.raw], name, { type: 'application/json' });

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'Kopia ocen Google — Neapol',
          text: 'Zapisz plik JSON w aplikacji Pliki (najlepiej iCloud Drive).'
        });
        setStatus(root, 'Menu udostępniania zostało zamknięte. Upewnij się w aplikacji Pliki, że JSON został zapisany.', 'ok');
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') {
          setStatus(root, 'Eksport anulowany. Dane gm-v1 pozostały bez zmian.', 'info');
          return;
        }
      }
    }

    downloadSnapshot(root, snapshot.raw, name);
  }

  function directDownload(root) {
    const snapshot = refreshStatus(root);
    if (!snapshot.ok) return;
    downloadSnapshot(root, snapshot.raw, fileName());
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.gm-export-card{margin:18px 0;padding:16px;border:2px solid #1f3864;border-radius:14px;background:#f5f8ff;box-shadow:0 2px 10px rgba(31,56,100,.08)}',
      '.gm-export-card h2{margin:0 0 8px;font-size:19px;color:#1f3864}',
      '.gm-export-card p{margin:7px 0;line-height:1.4}',
      '.gm-export-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
      '.gm-export-button{appearance:none;border:0;border-radius:10px;padding:12px 14px;font:inherit;font-weight:700;background:#1f3864;color:#fff;cursor:pointer}',
      '.gm-export-button.secondary{background:#fff;color:#1f3864;border:1px solid #1f3864}',
      '.gm-export-button:disabled{opacity:.45;cursor:not-allowed}',
      '.gm-export-status{margin-top:10px!important;padding:10px;border-radius:9px;font-size:13px;background:#eef1f5;color:#27313f}',
      '.gm-export-status.ok{background:#e6f6ea;color:#165d2a}',
      '.gm-export-status.warn{background:#fff4d6;color:#6d4b00}',
      '.gm-export-status.error{background:#fde8e7;color:#8b1d18}',
      '.gm-export-note{font-size:12px;color:#5f6874}'
    ].join('');
    document.head.appendChild(style);
  }

  function cardHtml() {
    return [
      '<h2>💾 Eksport ocen Google</h2>',
      '<p>Zapisz kopię wszystkich ocen przechowywanych przez Safari w <code>localStorage</code> pod kluczem <code>gm-v1</code>.</p>',
      '<p class="gm-export-note"><strong>Bezpiecznie:</strong> eksport tylko odczytuje dane. Nie usuwa ich, nie nadpisuje i nie łączy się z Google API.</p>',
      '<div class="gm-export-actions">',
      '<button type="button" class="gm-export-button" data-gm-export-action="share">Eksportuj / Zapisz w Plikach</button>',
      '<button type="button" class="gm-export-button secondary" data-gm-export-action="download">Pobierz JSON</button>',
      '</div>',
      '<p class="gm-export-status info" data-gm-export-status>Sprawdzanie danych…</p>'
    ].join('');
  }

  function bindCard(card) {
    if (card.dataset.gmExportBound === '1') return;
    card.dataset.gmExportBound = '1';
    const share = card.querySelector('[data-gm-export-action="share"]');
    const download = card.querySelector('[data-gm-export-action="download"]');
    if (share) share.addEventListener('click', function () { shareOrDownload(card); });
    if (download) download.addEventListener('click', function () { directDownload(card); });
    refreshStatus(card);
  }

  function mountStandalone() {
    const host = document.getElementById('gmExportStandalone');
    if (!host) return false;
    host.classList.add('gm-export-card');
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
    card.className = 'gm-export-card';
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
    if (moreButton) {
      moreButton.addEventListener('click', function () {
        window.setTimeout(mountInApp, 0);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Tylko do diagnostyki/testów; nie modyfikuje localStorage.
  window.NeapolGMExport = Object.freeze({
    storageKey: STORAGE_KEY,
    inspect: readSnapshot
  });
}());
