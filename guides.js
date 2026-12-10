// Neapol PWA v17 – audyt Michelin i Gault&Millau Italia, sprawdzony 10.12.2026.
(function(){
  const fold=s=>String(s||'').toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  function canonical(name){
    const n=fold(name);
    if(n.includes('antica pizzeria da michele')||n==='l antica pizzeria da michele') return 'da-michele';
    if(n.includes('gino e toto sorbillo')||n==='gino sorbillo') return 'gino-sorbillo';
    if(n.includes('50 kalo')) return '50-kalo';
    if(n.includes('concettina ai tre santi')) return 'concettina';
    if(n==='la locanda gesu vecchio') return 'locanda-gesu-vecchio';
    if(n==='januarius') return 'januarius';
    if(n.includes('10 diego vitagliano')) return 'diego-vitagliano';
    if(n.includes('tandem ragu')) return 'tandem';
    if(n.includes('pizzeria starita')) return 'starita';
    return n;
  }
  const MICHELIN_DIRECTORY='https://guide.michelin.com/it/it/campania/ristoranti';
  const GAULT_SOURCE='https://www.gaultmillau.it/it/gaultmillau-annuncia-il-debutto-della-sua-prima-guida-italia';
  const michelin={
    'da-michele':{label:'MICHELIN – selekcja',designation:'Restauracja wybrana do przewodnika; bez gwiazdki i bez Bib Gourmand',url:'https://guide.michelin.com/sa/en/campania/napoli/restaurant/da-michele'},
    'gino-sorbillo':{label:'MICHELIN – selekcja',designation:'Restauracja wybrana do przewodnika; bez gwiazdki i bez Bib Gourmand',url:'https://guide.michelin.com/it/it/campania/napoli/ristorante/gino-sorbillo'},
    '50-kalo':{label:'MICHELIN – selekcja',designation:'Restauracja wybrana do przewodnika; bez gwiazdki i bez Bib Gourmand',url:'https://guide.michelin.com/it/it/campania/napoli/ristorante/50-kalo'},
    'concettina':{label:'MICHELIN – selekcja',designation:'Restauracja wybrana do przewodnika; bez gwiazdki i bez Bib Gourmand',url:'https://guide.michelin.com/it/it/campania/napoli/ristorante/da-concettina-ai-tre-santi'},
    'locanda-gesu-vecchio':{label:'MICHELIN – Bib Gourmand',designation:'Bib Gourmand – dobry stosunek jakości do ceny (Via Giovanni Paladino 26; nie przenoszono oznaczenia automatycznie na Civico 4)',url:'https://guide.michelin.com/lt/en/campania/napoli/restaurant/locanda-gesu-vecchio'},
    'januarius':{label:'MICHELIN – selekcja',designation:'Restauracja wybrana do przewodnika; bez gwiazdki i bez Bib Gourmand',url:'https://guide.michelin.com/it/it/campania/napoli/ristorante/januarius'}
  };
  function lookup(name,address){
    const key=canonical(name),m=michelin[key]||null;
    return {
      key,michelin:m,
      michelinStatus:m?m.designation:'Niepotwierdzone – w researchu nie znaleziono aktualnej karty tego lokalu w przewodniku Michelin. To nie jest dowód, że lokal nigdy nie występował w przewodniku.',
      michelinUrl:m?m.url:MICHELIN_DIRECTORY,
      gaultStatus:'Brak oznaczenia – pierwsza edycja Gault&Millau Italia ma ukazać się w styczniu 2027; na 10.12.2026 nie ma opublikowanej włoskiej selekcji restauracji.',
      gaultUrl:GAULT_SOURCE
    };
  }
  const rows=[];
  const byKey=new Map();
  function add(listLabel,item){
    const key=canonical(item.n);
    let r=byKey.get(key);
    if(!r){
      const g=lookup(item.n,item.a);
      r={key,name:item.n,address:item.a||'',lists:[],michelin:g.michelin,michelinStatus:g.michelinStatus,michelinUrl:g.michelinUrl,gaultStatus:g.gaultStatus,gaultUrl:g.gaultUrl};
      byKey.set(key,r); rows.push(r);
    }
    if(!r.lists.includes(listLabel)) r.lists.push(listLabel);
  }
  (typeof GF!=='undefined'?GF:[]).forEach(x=>add('Bez glutenu',x));
  (typeof HITS!=='undefined'?HITS:[]).forEach(x=>add('Kultowe miejsca',x));
  (typeof GOOGLE_TOP20!=='undefined'?GOOGLE_TOP20:[]).forEach(x=>add('TOP 20 Google',x));
  rows.sort((a,b)=>Number(!a.michelin)-Number(!b.michelin)||a.name.localeCompare(b.name,'pl',{sensitivity:'base'}));
  window.NAPOLI_GUIDES={checked:'10.12.2026',lookup,rows,michelin,positiveCount:rows.filter(r=>r.michelin).length,MichelinDirectory:MICHELIN_DIRECTORY,gaultSource:GAULT_SOURCE};
})();
