// Game-laag: XP en levels, eigen avatar, chats op een nep-telefoon en de 60-seconden battle.

// ---------- XP en levels ----------
const xpVoor = n => 50 * n * (n - 1);              // level 2 = 100 XP, 3 = 300, 4 = 600, 5 = 1000 ...
const level = () => { let n = 1; while ((S.xp || 0) >= xpVoor(n + 1)) n++; return n; };
function xpBalk() {
  const n = level(), van = xpVoor(n), tot = xpVoor(n + 1), x = S.xp || 0;
  return { n, f: (x - van) / (tot - van), tekst: `${x - van} / ${tot - van} XP` };
}
function geefXP(n) {
  const voor = level();
  S.xp = (S.xp || 0) + n; bewaar();
  const na = level();
  if (na > voor) setTimeout(() => levelUp(na), 900);
}
function levelUp(n) {
  const nieuw = AVATAR_OPTIES.flatMap(o => o.keuzes.filter(k => k.lvl === n).map(k => k.naam || o.label)).slice(0, 4);
  const e = document.createElement('div'); e.className = 'levelup';
  e.innerHTML = `<div class="lu-kaart"><div class="lu-klein">NIEUW LEVEL</div><div class="lu-nr">${n}</div>
    ${nieuw.length ? `<div class="lu-items">Nieuw voor je avatar: ${nieuw.join(', ')}</div>` : ''}<button class="btn groen" id="luok">Top! 😎</button></div>`;
  document.body.appendChild(e); confetti(); piep([523, 659, 784, 1047, 1319], 0.1);
  e.querySelector('#luok').onclick = () => e.remove();
}

// ---------- avatar ----------
const AVATAR_OPTIES = [
  { id: 'huid', label: 'Huid', type: 'kleur', keuzes: [{ v: '#fde0cc' }, { v: '#f3c9a8' }, { v: '#d9a07a' }, { v: '#a8714a' }, { v: '#7a4a2e' }] },
  { id: 'stijl', label: 'Kapsel', type: 'tekst', keuzes: [{ v: 'lang', naam: 'Lang' }, { v: 'knot', naam: 'Knot' }, { v: 'kort', naam: 'Kort' }, { v: 'krullen', naam: 'Krullen' }] },
  { id: 'haar', label: 'Haarkleur', type: 'kleur', keuzes: [{ v: '#2a1d17' }, { v: '#5a3320' }, { v: '#8a4a22' }, { v: '#c98b4a' }, { v: '#e8c27a' }, { v: '#f472b6', lvl: 2, naam: 'roze haar' }, { v: '#8b5cf6', lvl: 3, naam: 'paars haar' }, { v: '#22d3ee', lvl: 4, naam: 'blauw haar' }] },
  { id: 'ogen', label: 'Ogen', type: 'kleur', keuzes: [{ v: '#8a5220' }, { v: '#3b5a8a' }, { v: '#4f7a3a' }, { v: '#2a1d17' }, { v: '#a855f7', lvl: 3, naam: 'paarse ogen' }] },
  { id: 'shirt', label: 'Shirt', type: 'kleur', keuzes: [{ v: '#f2a3b6' }, { v: '#3d7bd9' }, { v: '#23a065' }, { v: '#1f2340' }, { v: '#f4f2ff' }, { v: '#e5484d' }, { v: '#facc15', lvl: 2, naam: 'geel shirt' }, { v: '#a855f7', lvl: 2, naam: 'paars shirt' }] },
  { id: 'print', label: 'Print', type: 'tekst', keuzes: [{ v: '', naam: 'Geen' }, { v: 'hart', naam: '♥ Hart' }, { v: 'streep', naam: 'Strepen' }, { v: 'smiley', naam: '☺ Smiley', lvl: 2 }, { v: 'ster', naam: '★ Ster', lvl: 3 }, { v: 'bliksem', naam: '⚡ Bliksem', lvl: 4 }] },
  { id: 'onder', label: 'Onder', type: 'tekst', keuzes: [{ v: 'broek', naam: 'Broek' }, { v: 'rok', naam: 'Rok' }] },
  { id: 'broek', label: 'Kleur onder', type: 'kleur', keuzes: [{ v: '#34385a' }, { v: '#6f86c9' }, { v: '#2a2a2a' }, { v: '#e9e2d6' }, { v: '#f43f9e', lvl: 3, naam: 'roze broek' }] },
  { id: 'schoen', label: 'Sneakers', type: 'kleur', keuzes: [{ v: '#ffffff' }, { v: '#1f2340' }, { v: '#e5484d' }, { v: '#22d3ee', lvl: 2, naam: 'blauwe sneakers' }, { v: '#facc15', lvl: 3, naam: 'gele sneakers' }, { v: '#a3e635', lvl: 4, naam: 'neon sneakers' }] },
  { id: 'extra', label: 'Extra', type: 'tekst', keuzes: [{ v: '', naam: 'Niks' }, { v: 'bril', naam: '👓 Bril' }, { v: 'pet', naam: '🧢 Pet', lvl: 2 }, { v: 'koptelefoon', naam: '🎧 Koptelefoon', lvl: 3 }] },
];
const STANDAARD_AVATAR = { huid: '#f3c9a8', stijl: 'lang', haar: '#5a3320', ogen: '#8a5220', shirt: '#1f2340', print: 'streep', onder: 'broek', broek: '#6f86c9', schoen: '#ffffff', extra: '' };
// ---------- beste vriendin: zelf naam en uiterlijk kiezen ----------
const STANDAARD_VRIEND = { huid: '#fad6bf', stijl: 'lang', haar: '#b8572a', ogen: '#8a5220', shirt: '#f2a3b6', print: 'hart', onder: 'rok', broek: '#6f86c9', schoen: '#c84a62', extra: '' };
const vriend = () => (S.vriendNaam || '').trim() || 'Léa';
let naamInTeksten = 'Léa';
// de naam staat in alle verhalen, chats en titels; die vervangen we overal (alleen hele woorden)
function vervangNaam(obj, oud, nieuw, gezien = new Set()) {
  if (!obj || typeof obj !== 'object' || gezien.has(obj)) return; gezien.add(obj);
  const re = new RegExp(`(?<!\\p{L})${oud.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'gu');
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (typeof v === 'string') obj[k] = v.replace(re, nieuw);
    else if (v && typeof v === 'object' && !(v instanceof RegExp)) vervangNaam(v, oud, nieuw, gezien);
  }
}
function zetVriend() {
  const a = Object.assign({}, STANDAARD_VRIEND, S.vriendAvatar || {});
  Object.assign(PERSONEN.lea, { naam: vriend(), huid: a.huid, haar: a.haar, stijl: a.stijl, ogen: a.ogen, shirt: a.shirt, print: a.print, rok: a.onder === 'rok',
    broek: a.broek, schoen: a.schoen, bril: a.extra === 'bril', extra: a.extra, petKleur: a.shirt === '#1f2340' ? '#e5484d' : '#1f2340', wimpers: true });
  const nieuw = vriend();
  if (nieuw !== naamInTeksten) { [SCENES, CHATS, WERELDEN].forEach(o => vervangNaam(o, naamInTeksten, nieuw)); naamInTeksten = nieuw; }
}
function zetIk() {
  zetVriend();
  const a = Object.assign({}, STANDAARD_AVATAR, S.avatar || {});
  PERSONEN.ik = { naam: S.naam || 'Jij', huid: a.huid, haar: a.haar, stijl: a.stijl, ogen: a.ogen, shirt: a.shirt, print: a.print, rok: a.onder === 'rok', broek: a.broek,
    schoen: a.schoen, bril: a.extra === 'bril', extra: a.extra, petKleur: a.shirt === '#1f2340' ? '#e5484d' : '#1f2340', wimpers: true, pitch: 1.0, hoi: ['Salut!', 'Ça va?'] };
}
const kopSVG = (wie, cls = '') => `<svg class="kopje ${cls}" viewBox="-105 -365 210 210" aria-hidden="true">${figuur(wie)}</svg>`;
const heelSVG = wie => `<svg class="heel" viewBox="-130 -380 260 395" aria-hidden="true">${figuur(wie)}</svg>`;

// avatar maken: voor jezelf (wie = 'ik') of voor je beste vriendin (wie = 'vriend')
function avatarMaker(eerste = false, wie = 'ik') {
  zetIk();
  const isVriend = wie === 'vriend', sleutel = isVriend ? 'vriendAvatar' : 'avatar', basis = isVriend ? STANDAARD_VRIEND : STANDAARD_AVATAR;
  const a = Object.assign({}, basis, S[sleutel] || {}), lv = level();
  const kop = isVriend
    ? (eerste ? `<h1>Ontwerp je beste vriendin ❤️</h1><p class="sub">In Frankrijk krijg je een beste vriendin. Zij neemt je overal mee naartoe. Hoe heet ze en hoe ziet ze eruit?</p>` : kopbalk('❤️ Mijn beste vriendin', `<span class="lvchip">Level ${lv}</span>`))
    : (eerste ? `<h1>Maak je avatar 😎</h1><p class="sub">Zo zie jij eruit in de game. Je kan het later altijd nog veranderen. Met hogere levels speel je coole items vrij.</p>` : kopbalk('👕 Mijn avatar', `<span class="lvchip">Level ${lv}</span>`));
  // bij de eerste keer: terug naar het vorige scherm (naam aanpassen of je eigen avatar)
  const terugEerst = eerste ? `<button class="link terug-eerst" id="terugeerst">← ${isVriend ? 'Terug naar mijn avatar' : 'Naam aanpassen'}</button>` : '';
  app.innerHTML = `<div class="wrap avatarmaker">${terugEerst}${kop}
    <div class="am-raster">
      <div class="am-voorbeeld" id="voorbeeld">${heelSVG(isVriend ? 'lea' : 'ik')}${isVriend ? `<div class="am-naam" id="naamlabel">${esc(vriend())}</div>` : ''}</div>
      <div class="am-opties">
        ${isVriend ? `<div class="am-groep"><b>Naam</b><input id="vnaam" class="tekstveld" maxlength="14" value="${esc(vriend())}" placeholder="Bijvoorbeeld Léa, Chloé, Inès..." autocomplete="off"><span class="klein">Kies een Franse naam, dat is extra echt. Bijvoorbeeld Chloé, Inès, Manon of Camille.</span></div>` : ''}
        ${AVATAR_OPTIES.map(o => `<div class="am-groep"><b>${o.label}</b><div class="am-keuzes">${o.keuzes.map(k => {
        const dicht = k.lvl && k.lvl > lv, aan = a[o.id] === k.v;
        return o.type === 'kleur'
          ? `<button class="am-kleur ${aan ? 'aan' : ''} ${dicht ? 'dicht' : ''}" data-o="${o.id}" data-v="${k.v}" style="--k:${k.v}" ${dicht ? `title="Level ${k.lvl}"` : ''}>${dicht ? `🔒<small>${k.lvl}</small>` : ''}</button>`
          : `<button class="chip am-tekst ${aan ? 'aan' : ''} ${dicht ? 'dicht' : ''}" data-o="${o.id}" data-v="${k.v}">${dicht ? '🔒 ' : ''}${k.naam}${dicht ? ` <small>lvl ${k.lvl}</small>` : ''}</button>`;
      }).join('')}</div></div>`).join('')}</div>
    </div>
    <div class="rij"><button class="btn wit" id="random">🎲 Random</button><button class="btn groen" id="klaar">${eerste ? (isVriend ? 'Klaar, op naar Frankrijk! 🇫🇷' : 'Volgende →') : 'Opslaan ✓'}</button></div></div>`;
  if (!eerste) bindTerug();
  if (eerste) $('#terugeerst').onclick = () => { if (isVriend) avatarMaker(true, 'ik'); else { S.gevraagd = false; bewaar(); welkom(); } window.scrollTo(0, 0); };
  const herteken =() => { const y = window.scrollY; avatarMaker(eerste, wie); window.scrollTo(0, y); };
  if (isVriend) $('#vnaam').oninput = e => {
    const n = e.target.value.replace(/[^\p{L}\s'-]/gu, '').slice(0, 14);
    if (n.trim().length >= 2) { S.vriendNaam = n.trim(); bewaar(); zetVriend(); $('#naamlabel').textContent = vriend(); }
  };
  $$('.am-kleur, .am-tekst').forEach(b => b.onclick = () => {
    if (b.classList.contains('dicht')) { b.classList.remove('schud'); void b.offsetWidth; b.classList.add('schud'); return; }
    S[sleutel] = Object.assign({}, basis, S[sleutel] || {}, { [b.dataset.o]: b.dataset.v }); bewaar();
    herteken(); piep([700], 0.05);
  });
  $('#random').onclick = () => {
    const nieuw = {}; AVATAR_OPTIES.forEach(o => { const ok = o.keuzes.filter(k => !k.lvl || k.lvl <= lv); nieuw[o.id] = ok[Math.floor(Math.random() * ok.length)].v; });
    S[sleutel] = nieuw; bewaar(); herteken();
  };
  $('#klaar').onclick = () => { if (!S[sleutel]) { S[sleutel] = Object.assign({}, basis); bewaar(); } eerste ? home() : terug(); };
}

// ---------- chats ----------
const CHATS = [
  { id: 'lea', naam: 'Léa', wie: ['lea'], na: 'cour', status: 'online', berichten: [
    { van: 'lea', fr: 'Salut! 👋', nl: 'Hoi!' },
    { van: 'lea', fr: 'Ça va?', nl: 'Gaat het?' },
    { kies: [
      { fr: 'Ça va très bien! Et toi?', goed: true },
      { fr: 'Au revoir!', terug: { fr: 'Euh... déjà? 😂', nl: 'Euh... nu al?' }, tip: 'Au revoir is tot ziens. Léa vraagt hoe het gaat.' },
      { fr: 'Non.', terug: { fr: 'Non?? 😢', nl: 'Nee??' }, tip: 'Vertel hoe het met je gaat: Ça va...' } ] },
    { van: 'lea', fr: 'Très bien! 😎', nl: 'Heel goed!' },
    { van: 'lea', fr: 'À demain, à l\'école?', nl: 'Tot morgen, op school?' },
    { kies: [
      { fr: 'Oui! À demain! 👋', goed: true },
      { fr: 'À ce soir!', terug: { fr: 'Ce soir?? Non, demain! 😂', nl: 'Vanavond?? Nee, morgen!' }, tip: 'À ce soir = tot vanavond. Ze bedoelt morgen.' },
      { fr: 'Comment?', terug: { fr: 'À demain! À l\'école! 😅', nl: 'Tot morgen! Op school!' }, tip: 'Comment = hoe. Zeg gewoon ja en tot morgen.' } ] },
    { van: 'lea', fr: '🥐✨ Salut!', nl: 'Dag!' },
  ] },
  { id: 'hugo', naam: 'Hugo', wie: ['hugo'], na: 'rue', status: 'aan het skaten 🛹', berichten: [
    { van: 'hugo', fr: 'Salut! Tu vas où? 🛹', nl: 'Hoi! Waar ga jij naartoe?' },
    { kies: [
      { fr: 'Je vais au magasin.', goed: true },
      { fr: 'Je suis Hugo.', terug: { fr: 'Haha non, moi je suis Hugo 😂', nl: 'Haha nee, ík ben Hugo' }, tip: 'Hij vraagt waar je naartoe gaat: Je vais...' },
      { fr: 'Où ça?', terug: { fr: 'Euh... c\'est ma question! 🤔', nl: 'Euh... dat is mijn vraag!' }, tip: 'Où ça = waar dan. Zeg waar jij naartoe gaat.' } ] },
    { van: 'hugo', fr: 'Au magasin? Avec Léa?', nl: 'Naar de winkel? Met Léa?' },
    { kies: [
      { fr: 'Non, Léa va à la gare.', goed: true },
      { fr: 'Oui, il va au magasin.', terug: { fr: 'Il? Léa, c\'est "elle"! 😅', nl: 'Hij? Léa is "zij"!' }, tip: 'Léa is een meisje: elle. En ze ging naar het station.' } ] },
    { van: 'hugo', fr: 'Ah ok. Moi, je vais à la maison. 🎮', nl: 'Ah oké. Ik ga naar huis.' },
    { kies: [
      { fr: 'À bientôt!', goed: true },
      { fr: 'Bonjour!', terug: { fr: 'Bonjour?? On se dit au revoir! 😂', nl: 'Goeiedag?? We nemen afscheid!' }, tip: 'Neem afscheid: tot binnenkort.' } ] },
    { van: 'hugo', fr: 'Salut! ✌️', nl: 'Dag!' },
  ] },
  { id: 'famille', naam: 'Famille 🏠', wie: ['maman', 'papa'], na: 'diner', status: 'Maman, Papa, jij', berichten: [
    { van: 'maman', fr: 'Le dîner est prêt! 🍝', nl: 'Het eten is klaar!' },
    { van: 'maman', fr: 'Tu es où?', nl: 'Waar ben jij?' },
    { kies: [
      { fr: 'Je suis dans le séjour.', goed: true },
      { fr: 'Je vais à la gare.', terug: { fr: 'À la gare?! Maintenant?! 😱', nl: 'Naar het station?! Nu?!' }, tip: 'Zeg waar je bent: Je suis dans...' },
      { fr: 'Tu es où?', terug: { fr: 'Moi? Je suis ici! 😤', nl: 'Ik? Ik ben hier!' }, tip: 'Mama wil weten waar jíj bent.' } ] },
    { van: 'papa', fr: 'Et moi, je suis dans le garage. 🔧', nl: 'En ik ben in de garage.' },
    { van: 'maman', fr: 'Vous êtes là?', nl: 'Zijn jullie er?' },
    { kies: [
      { fr: 'Oui, nous sommes là!', goed: true },
      { fr: 'Pourquoi?', terug: { fr: 'Parce que le dîner est prêt! 😤', nl: 'Omdat het eten klaar is!' }, tip: 'Pourquoi = waarom. Zeg dat jullie er zijn.' },
      { fr: 'Non, au revoir!', terug: { fr: 'Pas de dîner alors! 😂', nl: 'Dan geen eten!' }, tip: 'Haha. Zeg: ja, we zijn er.' } ] },
    { van: 'papa', fr: 'Un instant! 🏃‍♂️', nl: 'Een ogenblik!' },
    { van: 'maman', fr: '👍❤️', nl: '' },
  ] },
];
const chatOpen = c => geleerd(c.na) || sceneSterren(c.na) > 0;
const chatKlaar = c => !!(S.chats && S.chats[c.id]);
const ongelezen = () => CHATS.filter(c => chatOpen(c) && !chatKlaar(c)).length;
const chatIcoon = c => c.wie.length > 1 ? `<span class="duo">${kopSVG(c.wie[0])}${kopSVG(c.wie[1])}</span>` : kopSVG(c.wie[0]);

function chatLijst() {
  app.innerHTML = `<div class="wrap">${kopbalk('💬 Chats')}<div class="telefoon"><div class="tel-kop"><b>Berichten</b><span>📶 🔋</span></div>
    <div class="tel-lijst">${CHATS.map(c => {
      const open = chatOpen(c), klaar = chatKlaar(c), laatste = c.berichten.filter(b => b.fr).slice(klaar ? -1 : 0)[0];
      return `<button class="tel-rij ${open ? '' : 'dicht'}" data-chat="${c.id}" ${open ? '' : 'disabled'}>${chatIcoon(c)}
        <span class="tel-tekst"><b>${c.naam}</b><span>${open ? esc(laatste.fr) : '🔒 Speel eerst de missie ' + esc(SCENES[c.na].titel)}</span></span>
        ${open && !klaar ? '<span class="badge">1</span>' : klaar ? '<span class="vinkje">✓✓</span>' : ''}</button>`; }).join('')}</div></div></div>`;
  bindTerug();
  $$('.tel-rij:not(.dicht)').forEach(b => b.onclick = () => naar(() => chatScherm(b.dataset.chat)));
}

function chatScherm(id) {
  const c = CHATS.find(x => x.id === id);
  let i = 0, fouten = 0, xp = 0, weg = new Set();
  app.innerHTML = `<div class="wrap">${kopbalk('💬 ' + c.naam)}<div class="telefoon">
    <div class="tel-kop chat">${chatIcoon(c)}<span class="tel-tekst"><b>${c.naam}</b><span>${c.status}</span></span></div>
    <div class="tel-berichten" id="ber"></div><div class="tel-antwoord" id="antw"></div></div></div>`;
  bindTerug();
  const ber = $('#ber');
  const scroll = () => ber.scrollTo({ top: ber.scrollHeight, behavior: 'smooth' });
  function voegToe(html) { ber.insertAdjacentHTML('beforeend', html); scroll(); }
  function inkomend(b) {
    const p = PERSONEN[b.van];
    voegToe(`<div class="msg in" data-nl="${esc(b.nl || '')}">${c.wie.length > 1 ? `<span class="msg-naam">${p.naam}</span>` : ''}<span class="msg-fr">${esc(b.fr)}</span>
      ${b.nl ? `<span class="msg-nl" hidden>${esc(b.nl)}</span>` : ''}<span class="msg-knoppen"><button class="msg-k spk">🔊</button>${b.nl ? '<button class="msg-k vrt">🇳🇱</button>' : ''}</span></div>`);
    const el = ber.lastElementChild;
    el.querySelector('.spk').onclick = () => spreekAls(b.van, b.fr.replace(/[^\p{L}\p{P}\s]/gu, ''));
    const v = el.querySelector('.vrt'); if (v) v.onclick = () => { el.querySelector('.msg-nl').hidden = false; v.remove(); };
    piep([880, 1175], 0.06);
    return /\p{L}/u.test(b.fr) ? spreekAls(b.van, b.fr.replace(/[^\p{L}\p{P}\s]/gu, '')) : new Promise(r => setTimeout(r, 700));
  }
  const nogHier = () => document.body.contains(ber);
  function typen(van, klaar) {
    voegToe(`<div class="msg in typing">${c.wie.length > 1 ? `<span class="msg-naam">${PERSONEN[van].naam}</span>` : ''}<span class="puntjes"><i></i><i></i><i></i></span></div>`);
    later(() => { const t = ber.querySelector('.typing'); if (t) t.remove(); klaar(); }, 1100);
  }
  function systeem(t) { voegToe(`<div class="msg sys">${t}</div>`); }
  function stap() {
    if (!nogHier()) return;
    const b = c.berichten[i];
    if (!b) return einde();
    // volgend bericht pas als het vorige helemaal is voorgelezen
    if (b.van) { typen(b.van, () => { i++; inkomend(b).then(() => { if (nogHier()) later(stap, 450); }); }); return; }
    // antwoordkeuze
    const opties = schud(b.kies.filter(x => !weg.has(x)));
    $('#antw').innerHTML = `<div class="tel-hint">Kies je antwoord:</div>` + opties.map((o, k) => `<button class="snel" data-k="${k}">${esc(o.fr)}</button>`).join('');
    $$('#antw .snel').forEach(knop => knop.onclick = () => {
      const o = opties[+knop.dataset.k];
      $('#antw').innerHTML = '';
      voegToe(`<div class="msg uit"><span class="msg-fr">${esc(o.fr)}</span><span class="msg-tijd">✓✓</span></div>`);
      const eigen = spreekAls('ik', o.fr.replace(/[^\p{L}\p{P}\s]/gu, ''));
      if (o.goed) { piepGoed(); xp += 10; geefXP(10); i++; weg = new Set(); eigen.then(() => { if (nogHier()) later(stap, 400); }); }
      else {
        fouten++; piepFout();
        const wie = c.wie[0];
        eigen.then(() => { if (nogHier()) later(() => typen(wie, () => {
          inkomend({ van: wie, fr: o.terug.fr, nl: o.terug.nl }).then(() => { if (!nogHier()) return; systeem('💡 ' + esc(o.tip)); weg.add(o); stap(); });
        }), 300); });
      }
    });
    scroll();
  }
  function einde() {
    S.chats = S.chats || {}; const eerder = S.chats[c.id]; S.chats[c.id] = true; bewaar(); registreerDag();
    if (!eerder) geefXP(25);
    systeem(`✅ Chat klaar! +${xp + (eerder ? 0 : 25)} XP${fouten === 0 ? ' · zonder foutjes 🔥' : ''}`);
    $('#antw').innerHTML = '<button class="btn groen" id="klaarchat">Terug naar chats</button>';
    $('#klaarchat').onclick = terug;
  }
  zetIk(); later(stap, 500);
}

// ---------- battle: 60 seconden ----------
function battle() {
  const rec = (S.records && S.records.battle) || 0;
  app.innerHTML = `<div class="wrap battle-start">${kopbalk('⚡ Battle')}
    <div class="arena-intro"><div class="bliksem">⚡</div><h1>60 seconden</h1>
    <p class="sub">Zoveel mogelijk goed. Elke goede op rij verhoogt je combo tot ×5. Fout = combo weg en 3 seconden eraf.</p>
    <div class="record">🏆 Jouw record: <b>${rec}</b></div>
    <div class="rij midden"><button class="btn groen groot" id="start">START</button></div></div></div>`;
  bindTerug();
  $('#start').onclick = () => aftellen(3);
  function aftellen(n) {
    $('.arena-intro').innerHTML = `<div class="aftel">${n || 'GO!'}</div>`; piep([n ? 660 : 1047], 0.15);
    if (n) later(() => aftellen(n - 1), 700); else later(spel, 600);
  }
  function spel() {
    const lijst = pool().length >= 6 ? pool() : WOORDEN;
    let tijd = 60, score = 0, combo = 1, goed = 0, beste = 1, bezig = false;
    app.innerHTML = `<div class="arena"><div class="arena-top"><button class="rond glas" id="terug">←</button>
      <div class="tijdbalk"><i id="tijd"></i></div><div class="score" id="score">0</div></div>
      <div class="combo" id="combo">×1</div><div class="arena-vraag" id="vraag"></div><div class="arena-opties" id="opties"></div></div>`;
    bindTerug();
    const klok = setInterval(() => {
      tijd -= 0.1; const t = $('#tijd'); if (!t) return clearInterval(klok);
      t.style.width = Math.max(0, tijd / 60 * 100) + '%'; t.classList.toggle('laag', tijd < 10);
      if (tijd <= 0) { clearInterval(klok); klaar(); }
    }, 100);
    intervals.push(klok);
    function nieuw() {
      const w = lijst[Math.floor(Math.random() * lijst.length)], r = Math.random() < .5 ? 'fr' : 'nl', veld = r === 'fr' ? 'nl' : 'fr';
      const opties = schud([w, ...afleiders(w, 3, veld)]);
      $('#vraag').innerHTML = `<span>${r === 'fr' ? '🇫🇷 → 🇳🇱' : '🇳🇱 → 🇫🇷'}</span><b>${esc(r === 'fr' ? w.fr : w.nl)}</b>`;
      $('#opties').innerHTML = opties.map((o, k) => `<button class="neon" data-k="${k}">${esc(o[veld])}</button>`).join('');
      bezig = false;
      $$('#opties .neon').forEach(b => b.onclick = () => {
        if (bezig) return; bezig = true;
        const o = opties[+b.dataset.k];
        if (o === w) {
          score += 10 * combo; goed++; combo = Math.min(5, combo + 1); beste = Math.max(beste, combo); markeer(w, true, true);
          b.classList.add('goed'); piep([660 + combo * 80], 0.08);
        } else {
          combo = 1; tijd -= 3; markeer(w, false); b.classList.add('fout');
          $$('#opties .neon')[opties.indexOf(w)].classList.add('goed'); piepFout();
          const a = $('.arena'); a.classList.remove('schud'); void a.offsetWidth; a.classList.add('schud');
        }
        $('#score').textContent = score; const cb = $('#combo'); cb.textContent = '×' + combo; cb.className = 'combo c' + combo;
        later(nieuw, o === w ? 250 : 900);
      });
    }
    function klaar() {
      opruimen(); registreerDag();
      S.records = S.records || {}; const oud = S.records.battle || 0, record = score > oud;
      if (record) S.records.battle = score;
      const xp = Math.round(score / 5); geefXP(xp); bewaar();
      app.innerHTML = `<div class="wrap battle-start"><div class="arena-intro">
        <div class="bliksem">${record ? '🏆' : '⚡'}</div><h1>${record ? 'NIEUW RECORD!' : 'Tijd om!'}</h1>
        <div class="eindscore">${score}</div><p class="sub">${goed} goed · hoogste combo ×${beste} · +${xp} XP</p>
        ${record ? '' : `<div class="record">🏆 Record: <b>${oud}</b></div>`}
        <div class="rij midden"><button class="btn wit" id="weg">← Terug</button><button class="btn groen" id="nog">🔁 Nog een keer</button></div></div></div>`;
      if (record) confetti();
      $('#weg').onclick = terug; $('#nog').onclick = () => vervangScherm(battle);
    }
    nieuw();
  }
}

// ---------- vriendschap met je beste vriendin: groeit met elke missie en chat ----------
function vriendHarten() {
  const missies = Object.keys(SCENES).filter(id => !SCENES[id].intro);
  const totaal = missies.length + CHATS.length;
  const gedaan = missies.filter(id => sceneSterren(id) > 0).length + CHATS.filter(chatKlaar).length;
  return Array.from({ length: totaal }, (_, k) => k < gedaan ? '❤️' : '🤍').join('');
}

function schattenTeller() {
  const ids = Object.keys(SCENES).filter(id => SCENES[id].schatten);
  const tot = ids.reduce((a, id) => a + SCENES[id].schatten.length, 0);
  const gev = ids.reduce((a, id) => a + ((S.schatten && S.schatten[id]) || []).length, 0);
  return `${gev}/${tot}`;
}

// ---------- hoofdmenu ----------
function hub() {
  zetIk();
  const xb = xpBalk(), n = ongelezen(), rec = (S.records && S.records.battle) || 0;
  app.innerHTML = `<div class="wrap hub">
    <div class="hub-kop">
      <button class="hub-avatar" id="avatar">${kopSVG('ik')}</button>
      <div class="hub-info"><h1>Salut${S.naam ? ', ' + esc(S.naam) : ''}!</h1><div class="klein" style="margin:-4px 0 6px">Jouw avontuur in Frankrijk 🇫🇷</div>
        <div class="lvrij"><span class="lvchip">LVL ${xb.n}</span><span class="xpbalk"><i style="width:${Math.round(xb.f * 100)}%"></i></span><span class="klein">${xb.tekst}</span></div></div>
      <div class="kop-r"><div class="pil" title="Gevonden schatten">⭐ ${schattenTeller()}</div><div class="pil" title="Dagen op rij">🔥 ${streakNu()}</div><button class="rond" id="inst" aria-label="Instellingen">⚙️</button></div>
    </div>
    <button class="vriendschap" id="vriend">${kopSVG('lea')}<div><b>Je beste vriendin: ${esc(vriend())}</b><span class="harten">${vriendHarten()}</span></div><span class="klein" style="margin-left:auto">✏️ aanpassen</span></button>
    <h3>🎯 Missies met ${esc(vriend())}</h3>
    <div class="werelden">${wereldKaart()}</div>
    <div class="hub-tegels">
      <button class="hubtegel chat" id="chats"><span class="ht-em">💬</span><b>Chats</b><span>${esc(vriend())} en Hugo sturen je berichtjes</span>${n ? `<span class="badge groot">${n}</span>` : ''}</button>
      <button class="hubtegel battle" id="battle"><span class="ht-em">⚡</span><b>Battle</b><span>60 sec · record ${rec}</span></button>
      <button class="hubtegel avatar" id="avatar2"><span class="ht-em">👕</span><b>Avatar</b><span>Pas je look aan</span></button>
      <button class="hubtegel oefen" id="oefen"><span class="ht-em">🃏</span><b>Oefenhoek</b><span>Flitskaarten, memory en meer</span></button>
    </div></div>`;
  $$('.wereld[data-wereld]').forEach(b => b.onclick = () => naar(() => wereldScherm(b.dataset.wereld)));
  $('#chats').onclick = () => naar(chatLijst);
  $('#vriend').onclick = () => naar(() => avatarMaker(false, 'vriend'));
  $('#battle').onclick = () => naar(battle);
  $('#avatar').onclick = $('#avatar2').onclick = () => naar(() => avatarMaker(false));
  $('#oefen').onclick = () => naar(oefenHome);
  $('#inst').onclick = () => naar(instellingen);
}
