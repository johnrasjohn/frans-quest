// Minispelletjes die in de wereld zelf gespeeld worden (na elke portie draaikaartjes en als finale).
// Elk spel krijgt een lijst woorden en roept klaar(fouten) aan als het af is.

function spelplek(titel, uitleg) {
  const oud = $('.spelplek'); if (oud) oud.remove();
  const sp = document.createElement('div'); sp.className = 'spelplek';
  sp.innerHTML = `<div class="spel-kop"><b>${titel}</b><span>${uitleg}</span><span class="spel-rechts" id="spelrechts"></span></div><div class="spel-inhoud" id="spelinhoud"></div>`;
  $('#speel').appendChild(sp);
  return sp;
}
const sluitSpel = () => { const sp = $('.spelplek'); if (sp) { sp.classList.add('weg'); setTimeout(() => sp.remove(), 300); } };
const schudEl = el => { el.classList.remove('schud'); void el.offsetWidth; el.classList.add('schud'); };

// 🧠 memory: Franse en Nederlandse kaartjes omdraaien tot alle paren gevonden zijn
function memoryMini(woorden, klaar) {
  spelplek('🧠 Memory', 'Zoek de paren: Frans + Nederlands');
  const kaarten = schud(woorden.flatMap(w => [{ w, kant: 'fr' }, { w, kant: 'nl' }]));
  $('#spelinhoud').innerHTML = `<div class="mgrid mini" style="grid-template-columns:repeat(${Math.min(4, Math.ceil(kaarten.length / 2))},1fr)">${kaarten.map((k, i) =>
    `<button class="mk" data-i="${i}"><span class="in"><span class="z rug">?</span><span class="z vk ${k.kant}"><small>${k.kant === 'fr' ? '🇫🇷' : '🇳🇱'}</small>${esc(k.w[k.kant])}</span></span></button>`).join('')}</div>`;
  let open = [], beurten = 0, paren = 0, bezig = false;
  const el = $$('.spelplek .mk');
  el.forEach(b => b.onclick = () => {
    const i = +b.dataset.i, k = kaarten[i];
    if (bezig || b.classList.contains('open') || b.classList.contains('klaar')) return;
    b.classList.add('open'); if (k.kant === 'fr') spreek(k.w);
    open.push(i); if (open.length < 2) return;
    beurten++; $('#spelrechts').textContent = beurten + ' beurten';
    const [a, c] = open; open = [];
    if (kaarten[a].w === kaarten[c].w) {
      el[a].classList.add('klaar'); el[c].classList.add('klaar'); piepGoed(); paren++; markeer(kaarten[a].w, true, true);
      if (paren === woorden.length) later(() => { sluitSpel(); klaar(Math.max(0, beurten - woorden.length - 1)); }, 900);
    } else { bezig = true; later(() => { el[a].classList.remove('open'); el[c].classList.remove('open'); bezig = false; }, 1000); }
  });
}

// 🎈 ballonnen: het Franse woord staat bovenin, knal de ballon met de goede vertaling
function ballonMini(woorden, klaar) {
  spelplek('🎈 Ballonnen knallen', 'Tik de ballon met de goede vertaling!');
  const doelen = schud(woorden); let fouten = 0, nr = 0;
  const kleuren = ['#f43f5e', '#22d3ee', '#a3e635', '#facc15', '#a855f7', '#fb923c'];
  function ronde() {
    const w = doelen[nr];
    if (!w) { sluitSpel(); return klaar(fouten); }
    const opties = schud([w, ...afleiders(w, 3, 'nl', woorden)]);
    $('#spelrechts').textContent = `${nr + 1}/${doelen.length}`;
    $('#spelinhoud').innerHTML = `<div class="ballon-vraag">🇫🇷 ${esc(w.fr)}</div><div class="ballon-veld" id="bveld"></div>`;
    spreek(w);
    const veld = $('#bveld');
    opties.forEach((o, k) => {
      const b = document.createElement('button'); b.className = 'ballon';
      b.style.left = (6 + k * 23 + Math.random() * 6) + '%'; b.style.setProperty('--kl', kleuren[(nr + k) % kleuren.length]);
      b.style.animationDuration = (6.5 + Math.random() * 2.5) + 's'; b.style.animationDelay = (k * 0.25) + 's';
      b.innerHTML = `<span>${esc(o.nl)}</span>`;
      b.onclick = () => {
        if (b.classList.contains('knal')) return;
        b.style.bottom = getComputedStyle(b).bottom;   // ballon blijft op zijn plek terwijl hij knalt
        b.classList.add('knal');
        if (o === w) { $$('.ballon').forEach(x => x.style.pointerEvents = 'none'); piep([700, 1050], 0.07); markeer(w, true, true); nr++; later(ronde, 450); }
        else { fouten++; piepFout(); markeer(w, false); }
      };
      if (o === w) b.addEventListener('animationend', e => { if (e.animationName === 'opstijgen' && !b.classList.contains('knal')) { fouten++; ronde(); } });
      veld.appendChild(b);
    });
  }
  ronde();
}

// 🎧 wat hoor je: luister en kies hoe je het schrijft
function luisterMini(woorden, klaar) {
  spelplek('🎧 Wat hoor je?', 'Luister goed en tik het woord dat je hoort');
  const rij = schud(woorden); let fouten = 0, nr = 0;
  function vraag() {
    const w = rij[nr];
    if (!w) { sluitSpel(); return klaar(fouten); }
    $('#spelrechts').textContent = `${nr + 1}/${rij.length}`;
    const opties = schud([w, ...afleiders(w, 3, 'fr', woorden)]);
    $('#spelinhoud').innerHTML = `<div class="rij midden"><button class="spreek groot-luister" id="hoor">🔊</button></div>
      <div class="dkeuzes vier">${opties.map((o, k) => `<button class="optie" data-k="${k}">${esc(o.fr)}</button>`).join('')}</div>`;
    $('#hoor').onclick = () => spreek(w);
    later(() => spreek(w), 250);
    let klaarMetVraag = false;
    $$('.spelplek .optie').forEach(b => b.onclick = () => {
      if (klaarMetVraag) return;
      const o = opties[+b.dataset.k];
      if (o === w) { klaarMetVraag = true; $$('.spelplek .optie').forEach(x => x.disabled = true); b.classList.add('goed', 'pop'); piepGoed(); markeer(w, true, true); nr++; later(vraag, 650); }
      else { fouten++; piepFout(); markeer(w, false); b.classList.add('fout'); b.disabled = true; schudEl(b); spreek(w); }
    });
  }
  vraag();
}

// 🔗 koppelen: Frans en Nederlands verbinden; met klok = finale tegen de tijd
function koppelMini(woorden, klaar, { klok = false, titel = '🔗 Koppelen' } = {}) {
  spelplek(titel, klok ? 'Zo snel als je kan! Fout = 2 seconden erbij' : 'Tik een Frans woord en dan de vertaling');
  const rondes = []; const lijst = schud(woorden);
  for (let k = 0; k < lijst.length; k += 5) rondes.push(lijst.slice(k, k + 5));
  if (rondes.length > 1 && rondes[rondes.length - 1].length < 3) rondes[rondes.length - 2].push(...rondes.pop());
  let r = 0, fouten = 0, straf = 0; const start = Date.now();
  const tijd = () => (Date.now() - start) / 1000 + straf;
  if (klok) intervals.push(setInterval(() => { const t = $('#spelrechts'); if (t) t.textContent = `⏱️ ${tijd().toFixed(1)} s`; }, 100));
  function ronde() {
    const ws = rondes[r]; let sel = null, over = ws.length;
    if (!klok) $('#spelrechts').textContent = `ronde ${r + 1}/${rondes.length}`;
    $('#spelinhoud').innerHTML = `<div class="kolommen">
      <div class="kolom">${schud(ws).map(w => `<button class="kp fr" data-id="${w.id}" data-k="fr">${esc(w.fr)}</button>`).join('')}</div>
      <div class="kolom">${schud(ws).map(w => `<button class="kp" data-id="${w.id}" data-k="nl">${esc(w.nl)}</button>`).join('')}</div></div>`;
    $$('.spelplek .kp').forEach(b => b.onclick = () => {
      if (b.dataset.k === 'fr') spreek(WOORDEN.find(w => w.id === b.dataset.id));
      if (!sel || sel.dataset.k === b.dataset.k) { if (sel) sel.classList.remove('sel'); sel = b === sel ? null : b; if (sel) sel.classList.add('sel'); return; }
      if (sel.dataset.id === b.dataset.id) {
        sel.classList.add('weg'); b.classList.add('weg'); piepGoed(); sel = null; over--;
        markeer(WOORDEN.find(w => w.id === b.dataset.id), true, true);
        if (!over) { r++; if (r < rondes.length) later(ronde, 350); else later(() => { sluitSpel(); klaar(fouten, tijd()); }, 400); }
      } else {
        fouten++; straf += klok ? 2 : 0; piepFout(); [sel, b].forEach(x => { x.classList.remove('sel'); schudEl(x); }); sel = null;
      }
    });
  }
  ronde();
}

const MINISPELLEN = [
  { id: 'memory', fn: memoryMini, uitleg: 'Memory! Zoek de Franse en Nederlandse kaartjes die bij elkaar horen.' },
  { id: 'ballon', fn: ballonMini, uitleg: 'Ballonnen knallen! Tik de ballon met de goede vertaling voordat hij wegvliegt. 🎈' },
  { id: 'luister', fn: luisterMini, uitleg: 'Luisteren! Je hoort een woord. Welk woord was het?' },
  { id: 'koppel', fn: koppelMini, uitleg: 'Koppelen! Zoek steeds het Franse woord en de vertaling.' },
];
