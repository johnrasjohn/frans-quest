// Werelden, cartoonfiguren en dialogen.
// Een scène = decor + figuren (cast) + stappen. Staptypes:
//  verteller: de verteller vertelt het verhaal in het Nederlands
//  zeg    : een figuur zegt iets in het Frans (kom:true = komt erbij lopen)
//  keuze  : kies wat jij terugzegt (goed:true of uitleg bij fout)
//  zoek   : tik iets aan in de wereld (doel = data-obj), toon = figuur die dan verschijnt
//  puzzel : bouw de zin met woordblokjes (zin = goede volgorde, extra = afleiders)

const PERSONEN = {
  noor:  { naam: 'Noor',  huid: '#f6d3bb', haar: '#e8c27a', stijl: 'lang', shirt: '#22d3ee', broek: '#2a2a2a', ogen: '#3b5a8a', schoen: '#ffffff', wimpers: true, print: 'bliksem', extra: 'koptelefoon', pitch: 1.2, hoi: ['Hoi!'] },
  lea:   { naam: 'Léa',   huid: '#fad6bf', haar: '#b8572a', stijl: 'lang', shirt: '#f2a3b6', broek: '#6f86c9', rok: true, ogen: '#8a5220', schoen: '#c84a62', wimpers: true, print: 'hart', stemmen: [/Vivienne/i, /Denise/i], pitch: 1.05, hoi: ['Salut!', 'Ça va?', 'Oui!'] },
  hugo:  { naam: 'Hugo',  huid: '#9a6440', haar: '#241a15', stijl: 'krullen', shirt: '#3d7bd9', broek: '#3a4660', ogen: '#4a2e16', schoen: '#ffffff', print: 'streep', stemmen: [/Remy/i, /Henri/i], pitch: 0.85, hoi: ['Salut!', 'Ça va très bien!', 'Bonjour!'] },
  maman: { naam: 'Maman', huid: '#f3c9a8', haar: '#5a3320', stijl: 'knot', shirt: '#d9506a', broek: '#34385a', rok: true, ogen: '#4f7a3a', schoen: '#34385a', wimpers: true, stemmen: [/Denise/i, /Vivienne/i], pitch: 0.95, hoi: ['Le dîner est prêt!', 'Ça va?'] },
  papa:  { naam: 'Papa',  huid: '#efc3a0', haar: '#4a3022', stijl: 'kort', shirt: '#3aa676', broek: '#2f3a55', ogen: '#3b5a8a', schoen: '#5a3a24', bril: true, baard: true, print: 'kraag', stemmen: [/Henri/i, /Remy/i], pitch: 0.7, hoi: ['Un instant!', 'Je suis ici!'] },
};

const OBJECTEN = {
  ecole:   { fr: "l'école",    nl: 'de school' },
  maison:  { fr: 'la maison',  nl: 'het huis' },
  gare:    { fr: 'la gare',    nl: 'het station' },
  magasin: { fr: 'le magasin', nl: 'de winkel' },
  sejour:  { fr: 'le séjour',  nl: 'de woonkamer' },
  bureau:  { fr: 'le bureau',  nl: 'het bureau, de werkkamer' },
  garage:  { fr: 'le garage',  nl: 'de garage' },
};

// Tekeningen (figuren en decors) staan in tekeningen.js

// ---------- werelden en scènes ----------
const WERELDEN = [
  { id: 'ecole', titel: 'Naar school', fr: "L'école", em: '🏫', kleur: 'blauw', scenes: ['cour', 'rue'] },
  { id: 'maison', titel: 'Bij Léa thuis', fr: 'La maison', em: '🏠', kleur: 'groen', scenes: ['diner'] },
  { id: 'resto', titel: 'Met Léa uit eten', fr: 'Le restaurant', em: '🍽️', kleur: 'rood', scenes: [] },
  { id: 'vacances', titel: 'Met Léa op vakantie', fr: 'Les vacances', em: '🏖️', kleur: 'oranje', scenes: [] },
];

const SCENES = {
  intro: { titel: 'Welkom in Frankrijk', fr: 'Bienvenue en France', nl: 'Je nieuwe straat', les: 1, decor: decorRue, intro: true,
    cast: { ik: { x: 650, y: 470, s: 0.64 }, lea: { x: 430, y: 470, s: 0.64, weg: true } },
    stappen: [
      { t: 'verteller', nl: 'Hoi! Ik ben Noor, je nicht. Ik woon al twee jaar in Frankrijk. Ik vertel je wat er gebeurt en help je als je het even niet weet.' },
      { t: 'verteller', nl: 'Jij bent net verhuisd naar Frankrijk! Nieuw huis, nieuwe straat, nieuwe school. En je kent hier nog niemand...' },
      { t: 'verteller', nl: 'Maar kijk! Daar komt iemand aan...' },
      { t: 'zeg', wie: 'lea', kom: true, fr: 'Salut! Bonjour!', nl: 'Hoi! Goeiedag!' },
      { t: 'zeg', wie: 'lea', fr: "Moi, c'est Léa. Et toi?", nl: 'Ik ben Léa. En jij?' },
      { t: 'keuze', vraag: 'Wat zeg je terug?', opties: [
        { fr: 'Salut Léa!', goed: true },
        { fr: 'Au revoir!', uitleg: "Au revoir is tot ziens. Je leert haar net kennen!" } ] },
      { t: 'zeg', wie: 'lea', fr: 'Ça va?', nl: 'Gaat het?' },
      { t: 'keuze', vraag: 'Zeg dat het goed gaat.', opties: [
        { fr: 'Oui, ça va bien!', goed: true },
        { fr: 'Non. Au revoir.', uitleg: 'Oei, niet zo stug 😄 Zeg dat het goed gaat.' } ] },
      { t: 'verteller', nl: 'Léa woont gewoon naast je! Vanaf nu is ze je beste vriendin. Ze neemt je overal mee naartoe en helpt je met je Frans.' },
      { t: 'zeg', wie: 'lea', fr: "À demain, à l'école!", nl: 'Tot morgen, op school!' },
    ] },
  cour: { titel: 'Eerste schooldag', fr: 'Salut, Léa!', nl: 'Léa stelt je voor aan Hugo', les: 1, decor: decorCour,
    cast: { lea: { x: 330, y: 505, s: 0.74 }, hugo: { x: 175, y: 505, s: 0.74, weg: true }, ik: { x: 575, y: 505, s: 0.74 } },
    stappen: [
      { t: 'verteller', nl: 'Je eerste schooldag in Frankrijk. Spannend! Gelukkig loopt Léa, je nieuwe beste vriendin, met je mee.' },
      { t: 'zeg', wie: 'lea', fr: 'Salut! Ça va?', nl: 'Hoi! Gaat het?' },
      { t: 'keuze', vraag: 'Wat zeg je terug?', opties: [
        { fr: 'Salut! Ça va bien.', goed: true },
        { fr: 'Au revoir!', uitleg: "Au revoir betekent 'tot ziens'. Je bent er net!" },
        { fr: 'Non, à demain.', uitleg: "Dat betekent 'nee, tot morgen'. Léa vraagt hoe het gaat." } ] },
      { t: 'keuze', vraag: 'Vraag nu aan Léa hoe het met háár gaat.', opties: [
        { fr: 'Et toi?', goed: true },
        { fr: 'Et moi?', uitleg: "Moi betekent 'ik'. Je vraagt naar Léa, dus naar jou: toi." },
        { fr: 'Où ça?', uitleg: "Où ça? betekent 'waar dan?'." } ] },
      { t: 'zeg', wie: 'lea', fr: 'Très bien! Voilà Hugo!', nl: 'Heel goed! Kijk, daar is Hugo!' },
      { t: 'zeg', wie: 'hugo', kom: true, fr: 'Bonjour!', nl: 'Goeiedag!' },
      { t: 'puzzel', vraag: 'Zeg goeiedag tegen Hugo en vraag hoe het gaat.', zin: ['Bonjour', 'Hugo!', 'Comment', 'ça', 'va?'], extra: ['très'] },
      { t: 'zeg', wie: 'hugo', fr: 'Ça va très bien! Et toi?', nl: 'Het gaat heel goed! En met jou?' },
      { t: 'keuze', vraag: 'Zeg dat het met jou héél goed gaat.', opties: [
        { fr: 'Ça va très bien!', goed: true },
        { fr: 'Ça va?', uitleg: "Dat is een vraag: 'gaat het?'. Hugo wil een antwoord." },
        { fr: 'Comment?', uitleg: "Comment betekent 'hoe'. Je geeft dan nog geen antwoord." } ] },
      { t: 'zeg', wie: 'lea', fr: "Voilà l'école!", nl: 'Kijk, daar is de school!' },
      { t: 'zoek', vraag: 'Waar is de school? Tik erop.', doel: 'ecole' },
      { t: 'verteller', geluid: 'bel', nl: '🔔 De schoolbel gaat! De schooldag zit erop. Morgen zie je Léa en Hugo weer.' },
      { t: 'keuze', vraag: 'Neem afscheid. Je ziet ze morgen weer.', opties: [
        { fr: 'À demain!', goed: true },
        { fr: 'À ce soir!', uitleg: "À ce soir betekent 'tot vanavond'. Je ziet ze pas morgen." },
        { fr: 'Bonjour!', uitleg: 'Bonjour zeg je als je iemand begroet, niet bij het afscheid.' } ] },
      { t: 'zeg', wie: 'lea', fr: 'À demain! Salut!', nl: 'Tot morgen! Dag!' },
      { t: 'zeg', wie: 'hugo', fr: 'Au revoir!', nl: 'Tot ziens!' },
    ] },
  rue: { titel: 'Waar ga je naartoe?', fr: 'Tu vas où?', nl: 'Léa laat je de stad zien', les: 2, decor: decorRue,
    cast: { lea: { x: 235, y: 470, s: 0.64 }, hugo: { x: 380, y: 470, s: 0.64 }, ik: { x: 545, y: 470, s: 0.64 } },
    stappen: [
      { t: 'verteller', nl: 'Na school laat Léa je de stad zien. Hugo loopt ook een stukje mee. Tik op de gebouwen om hun Franse naam te horen.' },
      { t: 'zeg', wie: 'hugo', fr: 'Moi, je vais à la maison. Et toi? Tu vas où?', nl: 'Ik ga naar huis. En jij? Waar ga jij naartoe?' },
      { t: 'zoek', vraag: 'Jij gaat naar de winkel. Tik op de winkel.', doel: 'magasin' },
      { t: 'puzzel', vraag: 'Zeg tegen Hugo: Ik ga naar de winkel. (Tip: à + le = au)', zin: ['Je', 'vais', 'au', 'magasin.'], extra: ['la', 'va'] },
      { t: 'zeg', wie: 'hugo', fr: 'Au magasin? Très bien!', nl: 'Naar de winkel? Heel goed!' },
      { t: 'zeg', wie: 'lea', fr: 'Et moi, je vais à la gare.', nl: 'En ik ga naar het station.' },
      { t: 'zoek', vraag: 'Waar gaat Léa naartoe? Tik erop.', doel: 'gare' },
      { t: 'zeg', wie: 'hugo', fr: 'Elle va où, Léa?', nl: 'Waar gaat Léa naartoe?' },
      { t: 'keuze', vraag: 'Hugo heeft niet goed geluisterd. Help hem!', opties: [
        { fr: 'Elle va à la gare.', goed: true },
        { fr: 'Il va à la gare.', uitleg: 'Léa is een meisje, dus zeg je elle, niet il.' },
        { fr: 'Elle va au magasin.', uitleg: 'Nee, jij gaat naar de winkel. Léa gaat naar het station.' } ] },
      { t: 'zeg', wie: 'lea', fr: 'Oui! Et Hugo va à la maison.', nl: 'Ja! En Hugo gaat naar huis.' },
      { t: 'zoek', vraag: 'Tik op het huis van Hugo.', doel: 'maison' },
      { t: 'keuze', vraag: 'Je ziet Léa en Hugo snel weer. Wat zeg je?', opties: [
        { fr: 'À bientôt!', goed: true },
        { fr: 'Ça va?', uitleg: "Ça va? betekent 'gaat het?'. Je wil afscheid nemen." },
        { fr: 'Voilà la gare!', uitleg: "Dat betekent 'kijk, daar is het station'." } ] },
      { t: 'zeg', wie: 'lea', fr: 'À bientôt!', nl: 'Tot binnenkort!' },
      { t: 'zeg', wie: 'hugo', fr: 'Salut!', nl: 'Dag!' },
    ] },
  diner: { titel: 'Het eten is klaar!', fr: 'Le dîner est prêt!', nl: 'Eten bij Léa thuis', les: 3, decor: decorHuis, zoom: 1.3,
    cast: { maman: { x: 560, y: 478, s: 0.56 }, papa: { x: 900, y: 478, s: 0.56, weg: true }, ik: { x: 140, y: 478, s: 0.56 }, lea: { x: 285, y: 478, s: 0.56 } },
    stappen: [
      { t: 'verteller', nl: 'Léa nodigt je uit om bij haar thuis te eten. Jullie hangen samen in de woonkamer. Dan roept haar mama...' },
      { t: 'zeg', wie: 'maman', fr: 'Le dîner est prêt! Tu es où?', nl: 'Het eten is klaar! Waar ben jij?' },
      { t: 'zoek', vraag: 'Jij en Léa zitten in de woonkamer. Tik op de woonkamer.', doel: 'sejour' },
      { t: 'puzzel', vraag: 'Zeg tegen mama: Ik ben in de woonkamer.', zin: ['Je', 'suis', 'dans', 'le', 'séjour.'], extra: ['vais', 'garage'] },
      { t: 'zeg', wie: 'maman', fr: 'Très bien! Et papa? Il est où?', nl: 'Heel goed! En papa? Waar is hij?' },
      { t: 'zoek', vraag: 'Zoek papa! Tik op de kamer waar hij zit.', doel: 'garage', toon: 'papa', fout: 'Daar is papa niet. Zoek verder!' },
      { t: 'zeg', wie: 'papa', fr: 'Oui, je suis ici! Un instant!', nl: 'Ja, ik ben hier! Een ogenblik!' },
      { t: 'keuze', vraag: 'Vertel de mama van Léa waar papa is.', opties: [
        { fr: 'Il est dans le garage.', goed: true },
        { fr: 'Elle est dans le garage.', uitleg: 'Papa is een man, dus zeg je il.' },
        { fr: 'Il est dans le bureau.', uitleg: 'Kijk nog eens goed: papa staat bij de auto.' } ] },
      { t: 'zeg', wie: 'maman', fr: 'Alors... vous êtes là?', nl: 'Dus... zijn jullie er?' },
      { t: 'keuze', vraag: 'Mama vraagt of jullie er zijn. Wat zeg je?', opties: [
        { fr: 'Oui, nous sommes là!', goed: true },
        { fr: 'Non, au revoir!', uitleg: 'Haha, dan krijg je geen eten! Zeg dat jullie er zijn.' },
        { fr: 'Pourquoi?', uitleg: "Pourquoi betekent 'waarom'. Mama wil weten of jullie er zijn." } ] },
      { t: 'zeg', wie: 'papa', fr: 'Le dîner est prêt? Super!', nl: 'Is het eten klaar? Super!' },
      { t: 'verteller', nl: 'Bon appétit! Je hebt een heel gesprek gevoerd met de familie van Léa. Je Frans wordt echt goed!' },
    ] },
};

// ---------- wereldkaart en wereldscherm ----------
const sceneSterren = id => (S.scenes && S.scenes[id]) || 0;
function wereldKaart() {
  return WERELDEN.map(w => {
    const tot = w.scenes.length * 3, st = w.scenes.reduce((a, id) => a + sceneSterren(id), 0);
    return w.scenes.length
      ? `<button class="wereld ${w.kleur}" data-wereld="${w.id}"><span class="wthumb"><svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice">${SCENES[w.scenes[0]].decor()}</svg></span><b>${w.em} ${w.titel}</b><span>🇫🇷 ${w.fr}</span><span class="wst">★ ${st} / ${tot}</span></button>`
      : `<div class="wereld dicht"><span class="wthumb leeg">${w.em}</span><b>${w.titel}</b><span>🇫🇷 ${w.fr}</span><span class="wst">🔒 Binnenkort</span></div>`;
  }).join('');
}
// woordjes die je moet kennen voor elk verhaal (precies zoals in woorden.js)
const SCENE_WOORDEN = {
  cour: ['bonjour', 'salut', 'Ça va?', 'Comment ça va?', 'Ça va (très) bien.', 'bien', 'très', 'et', 'toi', 'Voilà ...', "l'école", 'À demain.', 'À ce soir.', 'Au revoir.'],
  rue: ['aller', 'je', 'tu', 'il', 'elle', 'Tu vas où?', 'Je vais à la gare.', 'Il va à la maison.', 'à (au)', 'la maison', 'la gare', 'le magasin', 'À bientôt.'],
  diner: ['être', 'Tu es où?', 'Je suis ici.', 'dans', 'un séjour', 'un bureau', 'un garage', 'Je suis dans le séjour.', 'une maman', 'un papa', 'Elle est dans le garage.', 'un instant', 'Vous êtes là?', 'Oui, nous sommes là.', 'Le dîner est prêt.'],
};
const sceneWoorden = sid => (SCENE_WOORDEN[sid] || []).map(fr => WOORDEN.find(w => w.fr === fr)).filter(Boolean);
const geleerd = sid => !!(S.geleerd && S.geleerd[sid]);
// tussenstand bewaren, zodat ze kan stoppen en later verder gaat
const stand = (soort, id) => (S[soort] || {})[id];
function zetStand(soort, id, waarde) { S[soort] = S[soort] || {}; if (waarde == null) delete S[soort][id]; else S[soort][id] = waarde; bewaar(); }

function wereldScherm(id) {
  const w = WERELDEN.find(x => x.id === id);
  app.innerHTML = `<div class="wrap">${kopbalk(`${w.em} ${w.titel}`)}<p class="sub">In het Frans: ${w.fr}. Leer eerst de draaikaartjes, dan mag de missie starten.</p>
    <div class="scenelijst">${w.scenes.map((sid, i) => {
      const sc = SCENES[sid], open = i === 0 || sceneSterren(w.scenes[i - 1]) > 0, kent = geleerd(sid);
      return `<div class="scenekaart ${open ? '' : 'dicht'}">
        <div class="skop"><span class="nr">${open ? i + 1 : '🔒'}</span><span class="stekst"><small class="missienr">MISSIE ${i + 1}</small><b>${sc.titel}</b><span>${sc.nl} · 🇫🇷 ${sc.fr} · les ${sc.les}</span></span>
        <span class="sterren">${sterHtml(sceneSterren(sid))}</span></div>
        ${open ? (() => {
          const ls = stand('leerStand', sid), ms = stand('missieStand', sid), gespeeld = sceneSterren(sid) > 0;
          const leerLabel = ls && !kent ? '⏯ Verder met de kaartjes' : kent ? '🃏 Kaartjes herhalen' : '🃏 1. Leer de kaartjes';
          const speelLabel = !kent ? '🔒 2. Start missie' : ms ? `⏯ Verder met de missie (${Math.round(ms.stap / sc.stappen.length * 100)}%)` : gespeeld ? '🔁 Missie opnieuw spelen' : '▶ Start missie';
          return `<div class="sknoppen">
            <button class="btn ${kent ? 'wit' : 'groen'}" data-leer="${sid}">${leerLabel}</button>
            <button class="btn ${ms ? 'groen' : ''}" data-speel="${sid}" ${kent ? '' : 'disabled'}>${speelLabel}</button>
          </div>${(ls && !kent) || ms ? `<button class="link opnieuw" data-reset="${sid}">↺ Liever opnieuw beginnen</button>` : ''}`; })() : '<p class="klein" style="margin:10px 0 0">Speel eerst het vorige verhaal.</p>'}
      </div>`; }).join('')}</div></div>`;
  bindTerug();
  $$('[data-leer]').forEach(b => b.onclick = () => { const sid = b.dataset.leer; if (geleerd(sid)) zetStand('leerStand', sid, null); naar(() => leerWoorden(sid)); });
  $$('[data-speel]:not([disabled])').forEach(b => b.onclick = () => naar(() => speelScene(b.dataset.speel)));
  $$('[data-reset]').forEach(b => b.onclick = () => {
    const sid = b.dataset.reset;
    if (stand('missieStand', sid)) { zetStand('missieStand', sid, null); naar(() => speelScene(sid)); }
    else { zetStand('leerStand', sid, null); naar(() => leerWoorden(sid)); }
  });
}

// schoolbel: elektrische bel, ongeveer anderhalve seconde
function schoolbel() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const A = actx, t = A.currentTime, g = A.createGain(), trem = A.createGain(), lfo = A.createOscillator();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.05);
    g.gain.setValueAtTime(0.16, t + 1.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
    lfo.type = 'square'; lfo.frequency.value = 22; lfo.connect(trem.gain); trem.gain.value = 0.5;
    trem.connect(g).connect(A.destination);
    [1046, 1568, 2093].forEach((f, k) => { const o = A.createOscillator(); o.type = 'triangle'; o.frequency.value = f; const v = A.createGain(); v.gain.value = [1, .5, .25][k]; o.connect(v).connect(trem); o.start(t); o.stop(t + 2); });
    lfo.start(t); lfo.stop(t + 2);
  } catch (e) {}
}

// ---------- podium: beeldvullende wereld met figuren, bubbels en effecten ----------
let muziekIv = null;
function stopMuziek() {
  if (muziekIv) { clearInterval(muziekIv); muziekIv = null; }
  if (muziekBus) { const b = muziekBus; muziekBus = null; try { b.gain.setTargetAtTime(0.0001, actx.currentTime, 0.15); setTimeout(() => b.disconnect(), 800); } catch (e) {} }
}
function verlaatPodium() { stopMuziek(); window.onresize = null; }
// Lo-fi beat (82 BPM): zachte kick, snare, hi-hats met swing, warme bas en jazzy akkoorden.
// Alles wordt in de browser zelf gemaakt; geen muziekbestanden nodig. Zachter zodra iemand praat.
let muziekBus = null;
function muziekStart() {
  if (!S.muziek || muziekIv) return;
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const A = actx;
  // hoofdkanaal met warme filter (lo-fi gevoel)
  const bus = A.createGain(); bus.gain.value = 0.0001;
  const warm = A.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 2600; warm.Q.value = 0.4;
  bus.connect(warm).connect(A.destination); muziekBus = bus;
  bus.gain.setTargetAtTime(0.55, A.currentTime, 1.2);   // rustig infaden
  // ruis voor snare en hi-hat
  const ruis = A.createBuffer(1, A.sampleRate, A.sampleRate), d = ruis.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  const kick = t => {
    const o = A.createOscillator(), g = A.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    o.connect(g).connect(bus); o.start(t); o.stop(t + 0.4);
  };
  const ruisSlag = (t, freq, type, vol, dur) => {
    const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain();
    s.buffer = ruis; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(bus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  };
  const toon = (f, t, dur, vol, type = 'sine') => {
    const o = A.createOscillator(), g = A.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.05);
  };
  // Fmaj7 - Em7 - Dm7 - Cmaj7 (klassieke chill-progressie)
  const akk = [[174.6, 220.0, 261.6, 329.6], [164.8, 196.0, 246.9, 293.7], [146.8, 174.6, 220.0, 261.6], [130.8, 164.8, 196.0, 246.9]];
  const basloop = [0, null, null, 0, null, null, 1, null, 0, null, null, null, 2, null, 1, null];
  const zestiende = 60 / 82 / 4;
  let stap = 0, volgende = A.currentTime + 0.15;
  muziekIv = setInterval(() => {
    if (!S.muziek || A.state !== 'running') return;
    // zachter (niet stil) zolang er iemand praat
    bus.gain.setTargetAtTime(speechSynthesis.speaking ? 0.18 : 0.55, A.currentTime, 0.25);
    while (volgende < A.currentTime + 0.25) {
      const s = stap % 16, maat = Math.floor(stap / 16) % 4, ak = akk[maat];
      const t = volgende + (s % 2 ? zestiende * 0.18 : 0);           // swing
      if (s === 0 || s === 7 || s === 10) kick(t);
      if (s === 4 || s === 12) { ruisSlag(t, 1800, 'bandpass', 0.22, 0.18); toon(190, t, 0.08, 0.05, 'triangle'); }
      if (s % 2 === 0) ruisSlag(t, 7000, 'highpass', s % 4 === 0 ? 0.05 : 0.03, 0.05);
      if (s === 0) ak.forEach((f, k) => toon(f, t + k * 0.012, zestiende * 15, 0.028, 'triangle'));   // akkoord, licht gebroken
      if (s === 8) ak.slice(1).forEach(f => toon(f * 2, t, zestiende * 6, 0.012));
      const b = basloop[s]; if (b !== null) toon(ak[0] / 2 * [1, 1.5, 1.335][b], t, zestiende * 3, 0.09);
      volgende += zestiende; stap++;
    }
  }, 60);
}

function podium(sid, { titel, boven, onder }) {
  const sc = SCENES[sid]; zetIk();
  const zicht = new Set(Object.keys(sc.cast).filter(k => !sc.cast[k].weg));
  const decor = sc.decor(), knip = decor.lastIndexOf('<g class="sfeer"');
  verlaatPodium();
  app.innerHTML = `<div class="speel" id="speel">
    <svg viewBox="0 0 1000 690" id="svg" preserveAspectRatio="xMidYMid slice"><g id="wereld">${decor.slice(0, knip)}<g id="cast"></g><g id="schatten"></g></g>${decor.slice(knip)}</svg>
    <div id="bubbels"></div><div id="label"></div>
    <div class="hud-top">
      <button class="glas rond" id="terug" aria-label="Terug">←</button>
      <div class="glas titelchip"><b>${titel}</b><span class="sbalk" id="sbalk">${balk(0)}</span></div>
      <button class="glas rond" id="muziek" aria-label="Muziek">${S.muziek ? '🎵' : '🔇'}</button>
      <div class="glas sterpot" id="sterpot">⭐ <b id="sterteller">0</b></div>
    </div>
    <div class="hud-onder" id="paneel"></div>
    <div class="intro" id="intro"><div><span>${boven}</span><b>${titel}</b><i>${onder}</i></div></div>
  </div>`;
  bindTerug();
  if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  if (actx && actx.state === 'suspended') actx.resume();
  muziekStart();
  $('#muziek').onclick = () => { S.muziek = !S.muziek; bewaar(); $('#muziek').textContent = S.muziek ? '🎵' : '🔇'; if (S.muziek) muziekStart(); else stopMuziek(); };

  // camera
  let zoom = { k: 1, cx: 500, cy: 345 };
  const kaart = (x, y) => [zoom.cx + (x - zoom.cx) * zoom.k, zoom.cy + (y - zoom.cy) * zoom.k];
  function focus(wie) {
    if (wie && sc.cast[wie]) { const c = sc.cast[wie]; zoom = { k: sc.zoom || 1.12, cx: c.x, cy: c.y - 190 * c.s }; } else zoom = { k: sc.zoom ? 1.12 : 1, cx: 500, cy: 380 };
    $('#wereld').style.transform = `translate(${zoom.cx * (1 - zoom.k)}px, ${zoom.cy * (1 - zoom.k)}px) scale(${zoom.k})`;
  }
  function naarScherm(x, y) {
    const r = $('#svg').getBoundingClientRect(), s = Math.max(r.width / 1000, r.height / 690);
    const [zx, zy] = kaart(x, y);
    return [(r.width - 1000 * s) / 2 + zx * s, (r.height - 690 * s) / 2 + zy * s];
  }

  function tekenCast(nieuw) {
    const n = new Set([].concat(nieuw || []));
    $('#cast').innerHTML = [...zicht].map((w, k) => {
      const c = sc.cast[w];
      return `<g class="fig" data-wie="${w}" transform="translate(${c.x} ${c.y}) scale(${c.s})"><g class="${n.has(w) ? 'kom' : ''}" style="--van:${c.x > 500 ? 700 : -700}px;animation-delay:${n.size > 1 ? 1.2 + k * .35 : 0}s">${figuur(w)}</g></g>`;
    }).join('');
  }
  tekenCast([...zicht]);
  if (sc.nacht) $('#cast').style.filter = 'brightness(.78) saturate(.85) hue-rotate(-8deg)';

  // verborgen schatten: 3 gouden sterren per wereld, tikken = bonus
  const gevonden = () => (S.schatten && S.schatten[sid]) || [];
  $('#schatten').innerHTML = (sc.schatten || []).map(([x, y], k) => gevonden().includes(k) ? '' :
    `<g class="schat" data-k="${k}" transform="translate(${x} ${y})"><circle class="gloei" r="24" fill="url(#g-gloed)"/><g class="schitter"><path d="M0,-14 l4.5,9.5 10.5,1 -8,7.5 2.5,10.5 -9.5,-5.5 -9.5,5.5 2.5,-10.5 -8,-7.5 10.5,-1Z" fill="url(#g-goud)" stroke="#fff6d0" stroke-width="1.5"/></g></g>`).join('');
  $('#schatten').addEventListener('click', e => {
    const g = e.target.closest('.schat'); if (!g) return; e.stopPropagation();
    const k = +g.dataset.k, [x, y] = sc.schatten[k];
    S.schatten = S.schatten || {}; S.schatten[sid] = [...gevonden(), k]; bewaar();
    const [sx, sy] = naarScherm(x, y);
    g.remove(); piep([880, 1175, 1568], 0.08); geefXP(15);
    for (let n = 0; n < 10; n++) { const el = document.createElement('span'); el.className = 'spetter'; el.textContent = ['⭐', '✨'][n % 2]; const h = Math.random() * 6.28, a = 50 + Math.random() * 60;
      el.style.left = sx + 'px'; el.style.top = sy + 'px'; el.style.setProperty('--dx', Math.cos(h) * a + 'px'); el.style.setProperty('--dy', Math.sin(h) * a + 'px'); document.body.appendChild(el); setTimeout(() => el.remove(), 1100); }
    toast(`⭐ Schat gevonden! ${gevonden().length}/${sc.schatten.length} · +15 XP`);
  });

  // bubbels
  let laatste = null;
  function bubbel(wie, fr, nl, open = false) {
    laatste = [wie, fr, nl, open];
    const W = innerWidth;
    let stijl, cls = '';
    if (wie === 'jij-oud') { stijl = `right:3%;bottom:${$('#paneel').offsetHeight + 18}px`; cls = 'jij'; }
    else {
      const c = sc.cast[wie], [x, y] = naarScherm(c.x, c.y - 345 * c.s - 8);
      stijl = `left:${Math.min(W - 170, Math.max(170, x))}px;top:${Math.max(150, y)}px`;
    }
    if (wie === 'ik') cls = 'jij';
    $('#bubbels').innerHTML = `<div class="bubbel ${cls}" style="${stijl}"><span class="bnaam">${PERSONEN[wie].naam}</span><span class="bfr">${esc(fr)}</span>${nl ? `<span class="bnl" id="bnl" ${open ? '' : 'hidden'}>${esc(nl)}</span>` : ''}</div>`;
  }
  const wisBubbel = () => { laatste = null; $('#bubbels').innerHTML = ''; };
  window.onresize = () => { if (laatste) bubbel(...laatste); };

  // paneel: vraag met je eigen avatar, of de verteller
  const gids = () => `<div class="gids"><div class="coco" id="coco">${kopSVG('noor')}</div><span class="gidsnaam">NOOR</span></div>`;
  const verteller = (tekst, extra = '') => { $('#paneel').innerHTML = `<div class="coco-rij">${gids()}<div class="verteller" id="cocotekst">${tekst}</div></div>${extra}`; cocoSpreekt(tekst); };
  function paneel(tekst, extra = '') {
    $('#paneel').innerHTML = (tekst ? `<div class="coco-rij">${gids()}<div class="coco-tekst" id="cocotekst">${tekst}</div></div>` : '') + extra;
    if (tekst) cocoSpreekt(tekst);
  }
  const zetCoco = tekst => { const t = $('#cocotekst'); if (t) { t.innerHTML = tekst; cocoSpreekt(tekst); } };
  function cocoSpreekt(tekst) {
    const c = $('#coco'); if (c) { c.classList.add('praat'); later(() => c.classList.remove('praat'), 600 + tekst.length * 45); }
    spreekNL(tekst.replace(/<[^>]+>/g, ''));
  }

  // reacties en beloningen
  function reageer(soort) {
    $$('#cast .fig').forEach(f => {
      f.classList.remove('blij', 'verward'); void f.getBBox(); f.classList.add(soort);
      later(() => f.classList.remove(soort), 1300);
      if (soort === 'blij') spetter(f.dataset.wie);
    });
  }
  function spetter(wie) {
    const c = sc.cast[wie], [x, y] = naarScherm(c.x, c.y - 260 * c.s);
    for (let k = 0; k < 9; k++) {
      const e = document.createElement('span'); e.className = 'spetter'; e.textContent = ['⭐', '✨', '💖', '🌟'][k % 4];
      const hoek = Math.random() * Math.PI * 2, af = 60 + Math.random() * 80;
      e.style.left = x + 'px'; e.style.top = y + 'px';
      e.style.setProperty('--dx', Math.cos(hoek) * af + 'px'); e.style.setProperty('--dy', Math.sin(hoek) * af - 40 + 'px');
      document.body.appendChild(e); setTimeout(() => e.remove(), 1100);
    }
  }
  let sterren = 0, reeks = 0;
  function sterErbij(van) {
    sterren++; reeks++; geefXP(10);
    const r = van ? van.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const d = $('#sterpot').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const e = document.createElement('div'); e.className = 'vliegster'; e.textContent = '⭐';
    e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.setProperty('--dx', (d.left + 24 - x) + 'px'); e.style.setProperty('--dy', (d.top + 22 - y) + 'px');
    document.body.appendChild(e);
    setTimeout(() => { e.remove(); const t = $('#sterteller'); if (t) { t.textContent = sterren; const p = $('#sterpot'); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); piep([988, 1319], 0.08); } }, 750);
    if (reeks >= 3 && reeks % 3 === 0) toast(`🔥 ${reeks} op rij!`);
  }
  const misser = () => { reeks = 0; };
  function toast(tekst) {
    const e = document.createElement('div'); e.className = 'toast'; e.textContent = tekst;
    $('#speel').appendChild(e); setTimeout(() => e.remove(), 1800);
  }
  const zetBalk = f => { $('#sbalk').innerHTML = balk(f); };

  // feestkaart aan het eind
  function feest({ kop, tekst, sterrenNu, knoppen }) {
    wisBubbel(); focus(null); reageer('blij');
    $('#paneel').innerHTML = '';
    const e = document.createElement('div'); e.className = 'feest';
    e.innerHTML = `<div class="glas feestkaart"><div class="grote-sterren">${[0, 1, 2].map(k => `<span class="ster ${k < sterrenNu ? 'aan' : ''}" style="animation-delay:${.2 + k * 0.25}s">★</span>`).join('')}</div>
      <h1>${kop}</h1><p class="sub">${tekst}</p><div class="rij midden">${knoppen.map((k, i) => `<button class="btn ${k.kleur || ''}" data-i="${i}">${k.label}</button>`).join('')}</div></div>`;
    $('#speel').appendChild(e);
    e.querySelectorAll('[data-i]').forEach(b => b.onclick = knoppen[+b.dataset.i].doe);
    confetti(); piep([523, 659, 784, 1047], 0.12);
  }

  return { sc, zicht, tekenCast, focus, naarScherm, schatten: () => gevonden().length, bubbel, wisBubbel, paneel, verteller, zetCoco, reageer, sterErbij, misser, toast, zetBalk, feest, telSterren: () => sterren };
}

const vervangScherm = fn => { opruimen(); stapel[stapel.length - 1] = fn; fn(); };

// ---------- woordjes leren, in de wereld zelf ----------
// Per portie van 4: draaikaartjes, daarna steeds een ander spelletje (memory, ballonnen, luisteren, koppelen).
// Tot slot een snelle finale: alle woorden koppelen tegen de klok.
function leerWoorden(sid) {
  const sc = SCENES[sid], woorden = sceneWoorden(sid);
  const P = podium(sid, { titel: 'Woorden leren', boven: '📚 Training', onder: sc.titel });
  const juf = sc.cast.lea && !sc.cast.lea.weg ? 'lea' : Object.keys(sc.cast).find(k => !sc.cast[k].weg && k !== 'ik');
  const naam = PERSONEN[juf].naam;
  const porties = [];
  for (let k = 0; k < woorden.length; k += 4) porties.push(woorden.slice(k, k + 4));
  if (porties.length > 1 && porties[porties.length - 1].length === 1) porties[porties.length - 2].push(...porties.pop());
  const stappenTotaal = woorden.length * 3; let stappenGedaan = 0;
  const balkNu = () => P.zetBalk(stappenGedaan / stappenTotaal);
  const bewaard = geleerd(sid) ? null : stand('leerStand', sid);
  let pi = 0, i = 0, kaartenRij = [];

  // draaikaartjes: Frans voorkant, tik = omdraaien; "nog niet" = achteraan terug
  function kennis() {
    if (!kaartenRij.length) { kaartenRij = [...porties[pi]]; zetStand('leerStand', sid, { pi }); }
    const w = kaartenRij[0], nieuwePortie = i === 0;
    i++;
    balkNu(); P.focus(juf); P.wisBubbel();
    const oud = $('.draaiplek'); if (oud) oud.remove();
    $('#speel').insertAdjacentHTML('beforeend', `<div class="draaiplek"><div class="kaart" id="kaart"><div class="binnen">
      <div class="kant"><span class="vlag">🇫🇷 Frans</span><div class="woord">${esc(w.fr)}</div><span class="tik">Tik om om te draaien</span></div>
      <div class="kant achter"><span class="vlag">🇳🇱 Nederlands</span><div class="woord">${esc(w.nl)}</div><div class="leer-nl">${esc(w.fr)}</div></div>
    </div></div><div class="kaart-teller">Kaartje ${porties[pi].length - kaartenRij.length + 1} van ${porties[pi].length} · stapel ${pi + 1}/${porties.length}</div></div>`);
    later(() => spreekAls(juf, w.say || w.fr), 250);
    const intro = !nieuwePortie ? '' : pi === 0
      ? `Eerst ${porties[pi].length} draaikaartjes. Luister naar ${naam}, zeg het na en draai om. Daarna een spelletje!`
      : `Volgende stapel: ${porties[pi].length} kaartjes.`;
    P.paneel(intro, `<div class="rij" id="kaartknoppen"><button class="btn wit" id="nogeens">🔊</button><button class="btn" id="draai">Draai om 🔄</button></div>`);
    $('#nogeens').onclick = () => spreekAls(juf, w.say || w.fr);
    let om = false;
    const draai = () => {
      if (om) return; om = true; $('#kaart').classList.add('om'); piep([520, 700], 0.05);
      $('#kaartknoppen').innerHTML = `<button class="btn wit" id="nogeens">🔊</button><button class="btn rood" id="nee">😅 Nog niet</button><button class="btn groen" id="ja">😎 Ken ik</button>`;
      $('#nogeens').onclick = () => spreekAls(juf, w.say || w.fr);
      $('#nee').onclick = () => { opruimen(); markeer(w, false); kaartenRij.push(kaartenRij.shift()); kennis(); };
      $('#ja').onclick = () => {
        opruimen(); kaartenRij.shift(); stappenGedaan++;
        if (kaartenRij.length) return kennis();
        const k = $('.draaiplek'); if (k) k.remove();
        spelletje();
      };
    };
    $('#kaart').onclick = draai; $('#draai').onclick = draai;
  }

  // na elke stapel een ander spelletje
  function spelletje() {
    const spel = MINISPELLEN[(pi + (sid.length % MINISPELLEN.length)) % MINISPELLEN.length];
    balkNu(); P.focus(null); P.wisBubbel();
    P.paneel(spel.uitleg, '');
    let gemeld = false;
    spel.fn(porties[pi], fouten => {
      if (gemeld) return; gemeld = true;   // nooit twee keer doortellen
      stappenGedaan += porties[pi].length; balkNu();
      if (fouten === 0) { P.reageer('blij'); P.sterErbij(null); P.toast('🔥 Foutloos!'); } else P.reageer('blij');
      pi++; i = 0; kaartenRij = [];
      later(() => pi < porties.length ? kennis() : finaleIntro(), 900);
    });
  }

  // snelle finale: alles koppelen tegen de klok
  function finaleIntro() {
    zetStand('leerStand', sid, { eind: true });
    P.focus(juf); P.wisBubbel();
    P.paneel(`Finale! 🏁 Koppel alle ${woorden.length} woorden zo snel als je kan. Lukt het onder de ${woorden.length * 4} seconden?`,
      '<div class="rij"><button class="btn groen" id="start">Start de finale →</button></div>');
    $('#start').onclick = () => {
      opruimen(); P.paneel('', '');
      koppelMini(woorden, (fouten, tijd) => afgerond(fouten, tijd), { klok: true, titel: '🏁 Finale' });
    };
  }
  function afgerond(fouten, tijd) {
    zetStand('leerStand', sid, null);
    if (!geleerd(sid)) geefXP(30);
    S.geleerd = S.geleerd || {}; S.geleerd[sid] = true; bewaar(); registreerDag(); P.zetBalk(1);
    const snel = tijd <= woorden.length * 4;
    const sterren = fouten <= 1 && snel ? 3 : fouten <= 3 ? 2 : 1;
    P.feest({ kop: 'Missie vrijgespeeld! 🔓', tekst: `Finale in ${tijd.toFixed(1)} seconden, ${fouten === 0 ? 'zonder foutjes' : fouten + (fouten === 1 ? ' foutje' : ' foutjes')}${snel ? ' · binnen de tijd! ⚡' : ''}. De missie is nu open.`, sterrenNu: sterren,
      knoppen: [{ label: '🔁 Nog eens leren', kleur: 'wit', doe: () => vervangScherm(() => leerWoorden(sid)) },
                { label: '▶ Start missie', kleur: 'groen', doe: () => vervangScherm(() => speelScene(sid)) }] });
  }

  // hervatten waar ze gebleven was
  if (bewaard && bewaard.eind) later(() => { P.toast('⏯ Verder waar je was'); finaleIntro(); }, 1300);
  else if (bewaard && bewaard.pi > 0 && bewaard.pi < porties.length) {
    pi = bewaard.pi; stappenGedaan = porties.slice(0, pi).reduce((a, x) => a + x.length * 2, 0);
    later(() => { P.toast('⏯ Verder waar je was'); kennis(); }, 1300);
  } else later(kennis, 1300);
}

// ---------- verhaal spelen ----------
function speelScene(id) {
  const sc = SCENES[id];
  const P = podium(id, { titel: sc.titel, boven: '▶ Missie', onder: '🇫🇷 ' + sc.fr });
  let stap = 0, fouten = 0, zoekModus = null, laatsteSpreker = null;
  const bewaard = stand('missieStand', id);
  if (bewaard && bewaard.stap > 0 && bewaard.stap < sc.stappen.length) {
    stap = bewaard.stap; fouten = bewaard.fouten || 0;
    // figuren die al waren opgekomen weer in beeld zetten
    sc.stappen.slice(0, stap).forEach(s => { if (s.kom) P.zicht.add(s.wie); if (s.toon) P.zicht.add(s.toon); if (s.onthul) { const ot = $(`#svg [data-obj="${s.onthul}"]`); if (ot) ot.classList.remove('verborgen'); } });
    P.tekenCast();
  }

  $('#svg').addEventListener('click', e => {
    const fig = e.target.closest('.fig');
    if (fig && !zoekModus) { const p = PERSONEN[fig.dataset.wie]; const zin = p.hoi[Math.floor(Math.random() * p.hoi.length)]; P.bubbel(fig.dataset.wie, zin); return spreekAls(fig.dataset.wie, zin); }
    const obj = e.target.closest('.obj');
    if (!obj || (!zoekModus && ['zeg', 'verteller'].includes((sc.stappen[stap] || {}).t))) {
      // gewoon ergens in de wereld tikken = verder (bij gesprekken en de verteller)
      const v = $('#verder'); if (v && !zoekModus && ['zeg', 'verteller'].includes((sc.stappen[stap] || {}).t)) return v.click();
      if (!obj) return;
    }
    if (zoekModus) return zoekModus(obj.dataset.obj, obj);
    const info = OBJECTEN[obj.dataset.obj], l = $('#label');
    l.innerHTML = `<div class="label" style="left:${e.clientX}px;top:${e.clientY}px"><b>${esc(info.fr)}</b><span>${esc(info.nl)}</span></div>`;
    spreek(info.fr); later(() => { l.innerHTML = ''; }, 2200);
  });

  const verderKnop = () => `<div class="rij"><button class="btn" id="verder">Verder →</button></div>`;
  const bindVerder = () => { $('#verder').onclick = volgende; };
  function volgende() { opruimen(); stap++; zoekModus = null; $('#svg').classList.remove('zoeken'); if (stap >= sc.stappen.length) return klaar(); doeStap(); }

  function doeStap() {
    const s = sc.stappen[stap];
    zetStand('missieStand', id, { stap, fouten });
    P.zetBalk(stap / sc.stappen.length);
    if (s.t !== 'zeg') { P.wisBubbel(); P.focus(null); } else P.focus(s.wie);
    if (s.t === 'zoek') $$('#svg .obj').forEach(o => { o.classList.remove('gevonden'); o.classList.remove('wijs'); });

    // verteller en gesprekken lopen vanzelf door (tikken mag ook); 🇳🇱 of 🔊 zet het even op pauze
    const mijnStap = stap;
    let pauze = false;
    const vanzelfVerder = (belofte, rust) => belofte.then(() => later(() => { if (!pauze && stap === mijnStap) volgende(); }, rust));

    if (s.t === 'verteller') {
      if (s.geluid === 'bel') schoolbel();
      P.verteller(s.nl, verderKnop()); bindVerder();
      const leestijd = new Promise(r => setTimeout(r, 1400 + gewoneTekst(s.nl).length * 45));
      vanzelfVerder(S.noorStem && nlStem ? Promise.all([huidigePraat, new Promise(r => setTimeout(r, 1200))]) : leestijd, 700);
    }

    else if (s.t === 'zeg') {
      laatsteSpreker = s.wie;
      const start = () => { P.bubbel(s.wie, s.fr, s.nl); vanzelfVerder(spreekAls(s.wie, s.fr), 1300); };
      if (s.kom && !P.zicht.has(s.wie)) { P.zicht.add(s.wie); P.tekenCast(s.wie); later(start, 800); } else start();
      P.paneel('', `<div class="rij"><button class="btn wit" id="nogeens">🔊 Nog eens</button><button class="btn wit" id="vertaal">🇳🇱 Wat betekent het?</button><button class="btn" id="verder">Verder →</button></div>`);
      $('#nogeens').onclick = () => { pauze = true; spreekAls(s.wie, s.fr); };
      $('#vertaal').onclick = () => { pauze = true; const n = $('#bnl'); if (n) n.hidden = false; };
      bindVerder();
    }

    // 🎧 luisteren: tekst niet in beeld, kies wat het betekent
    else if (s.t === 'luister') {
      laatsteSpreker = s.wie; P.focus(s.wie);
      const hoor = () => { P.bubbel(s.wie, '🔊 . . .'); spreekAls(s.wie, s.fr); };
      later(hoor, 250);
      const opties = schud(s.opties.map((t, k) => ({ t, goed: k === 0 })));
      P.paneel(`🎧 Luister goed! Wat zegt ${PERSONEN[s.wie].naam}?`,
        `<div class="rij" style="margin-top:8px"><button class="btn wit" id="nogeens">🔊 Nog een keer horen</button></div><div class="dkeuzes">${opties.map((o, k) => `<button class="optie" data-k="${k}">${esc(o.t)}</button>`).join('')}</div><div id="na"></div>`);
      $('#nogeens').onclick = hoor;
      const knoppen = $$('.dkeuzes .optie');
      knoppen.forEach(b => b.onclick = () => {
        const o = opties[+b.dataset.k];
        if (o.goed) {
          knoppen.forEach(x => x.disabled = true); b.classList.add('goed', 'pop'); piepGoed();
          P.bubbel(s.wie, s.fr, s.nl, true); P.reageer('blij'); P.sterErbij(b);
          P.zetCoco('Goed geluisterd! 👂'); $('#na').innerHTML = verderKnop(); bindVerder();
        } else {
          fouten++; piepFout(); P.misser(); b.disabled = true; b.classList.add('fout'); schudEl(b);
          P.zetCoco('Niet helemaal. Luister nog een keer!'); later(hoor, 600);
        }
      });
    }

    // ⌨️ typen: kort Frans antwoord, accenten mogen bijna goed
    else if (s.t === 'typ') {
      const w = { fr: s.antwoord, alt: s.alt || [] };
      let hint = 0, klaarMet = false;
      P.paneel(s.vraag, `<input id="typin" class="invoer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Typ hier in het Frans...">
        <div class="accenten">${['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', "'"].map(a => `<button class="acc" data-a="${esc(a)}">${esc(a)}</button>`).join('')}</div>
        <div class="rij" id="typknoppen"><button class="btn wit" id="hintk">💡 Hint</button><button class="btn groen" id="check">Check ✓</button></div><div id="na"></div>`);
      const inp = $('#typin');
      $$('.hud-onder .acc').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a; inp.setRangeText(b.dataset.a, a, z, 'end'); inp.focus(); }; });
      $('#hintk').onclick = () => { hint = Math.min(2, hint + 1); P.zetCoco(`💡 Het begint zo: <b style="letter-spacing:3px">${esc(hintTekst(w, hint))}</b>`); inp.focus(); };
      const check = () => {
        if (klaarMet) return;
        if (!inp.value.trim()) return schudEl(inp);
        const r = controle(w, inp.value);
        if (r === 'fout') {
          fouten++; piepFout(); P.misser(); schudEl(inp); P.reageer('verward');
          if (hint < 2) { hint++; P.zetCoco(`Nog niet. 💡 Het begint zo: <b style="letter-spacing:3px">${esc(hintTekst(w, hint))}</b>`); }
          else P.zetCoco(`Het is <b>${esc(s.antwoord)}</b>. Typ het maar over!`);
          return;
        }
        klaarMet = true; inp.disabled = true; piepGoed();
        P.bubbel('ik', s.zeg || s.antwoord); spreekAls('ik', s.zeg || s.antwoord); P.reageer('blij'); P.sterErbij($('#check'));
        P.zetCoco(r === 'bijna' ? `Bijna perfect! Let op de accentjes: <b>${esc(s.antwoord)}</b>` : 'Perfect getypt! ⌨️✨');
        $('#typknoppen').remove(); $('#na').innerHTML = verderKnop(); bindVerder();
      };
      $('#check').onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
      later(() => inp.focus(), 300);
    }

    else if (s.t === 'keuze') {
      const opties = schud(s.opties), begin = Date.now();
      let foutGehad = false;
      P.paneel(s.vraag, `<div class="snelbalk"><i></i><span>⚡ snel = bonus</span></div><div class="dkeuzes">${opties.map((o, k) => `<button class="optie" data-k="${k}">${esc(o.fr)}</button>`).join('')}</div><div id="na"></div>`);
      const knoppen = $$('.dkeuzes .optie');
      knoppen.forEach(b => b.onclick = () => {
        const o = opties[+b.dataset.k];
        if (o.goed) {
          knoppen.forEach(x => x.disabled = true); b.classList.add('goed', 'pop'); piepGoed();
          P.bubbel('ik', o.fr); spreekAls('ik', o.fr); P.reageer('blij'); P.sterErbij(b);
          P.zetCoco(['Goed zo! 🔥', 'Top! 💯', 'Knap gedaan! 😎', 'Helemaal goed! ✨'][Math.floor(Math.random() * 4)]);
          if (!foutGehad && Date.now() - begin < 8000) { geefXP(5); later(() => P.toast('⚡ Snel! +5 XP'), 700); }
          const sb = $('.snelbalk'); if (sb) sb.remove();
          $('#na').innerHTML = verderKnop(); bindVerder();
        } else {
          foutGehad = true; fouten++; piepFout(); P.misser(); b.disabled = true; b.classList.add('fout', 'schud');
          const sb = $('.snelbalk'); if (sb) sb.remove();
          // jij zegt het verkeerde, de ander reageert grappig, dan legt Noor het uit
          P.bubbel('ik', o.fr);
          spreekAls('ik', o.fr).then(() => {
            if (stap !== mijnStap) return;
            const wie = laatsteSpreker && P.zicht.has(laatsteSpreker) ? laatsteSpreker : null;
            if (wie) { const r = ['Hein? 🤔', 'Quoi?! 😂', 'Euh... 😅', 'Oh là là! 🙈', 'Pardon?! 😳'][Math.floor(Math.random() * 5)]; P.bubbel(wie, r); P.reageer('verward'); spreekAls(wie, r); }
            P.zetCoco(o.uitleg + ' Probeer nog eens!');
          });
        }
      });
    }

    else if (s.t === 'zoek') {
      let mis = 0;
      P.paneel(s.vraag, '<div id="na"></div>');
      $('#svg').classList.add('zoeken');
      zoekModus = (o, el) => {
        const info = OBJECTEN[o];
        if (o === s.doel) {
          zoekModus = null; $('#svg').classList.remove('zoeken'); el.classList.add('gevonden'); piepGoed(); spreek(info.fr);
          if (s.toon) { P.zicht.add(s.toon); P.tekenCast(s.toon); }
          if (s.onthul) { const ot = $(`#svg [data-obj="${s.onthul}"]`); if (ot) ot.classList.remove('verborgen'); }
          P.reageer('blij'); P.sterErbij(null);
          P.zetCoco(`Goed zo! Dat is <b>${esc(info.fr)}</b>.`);
          $('#na').innerHTML = verderKnop(); bindVerder();
        } else {
          mis++; fouten++; piepFout(); P.misser(); spreek(info.fr);
          P.zetCoco(`Dat is <b>${esc(info.fr)}</b> (${esc(info.nl)}). ${s.fout || 'Zoek verder!'}`);
          if (mis >= 2 && !s.toon) $(`#svg .obj[data-obj="${s.doel}"]`).classList.add('wijs');
        }
      };
    }

    else if (s.t === 'puzzel') {
      const blokken = schud([...s.zin, ...(s.extra || [])].map((w, i) => ({ w, i })));
      let gekozen = [];
      P.paneel(s.vraag, `<div class="zinvak" id="zinvak"></div><div class="blokken" id="blokken"></div><div id="na"></div>`);
      const teken = () => {
        $('#zinvak').innerHTML = gekozen.length ? gekozen.map((b, k) => `<button class="blok in" data-k="${k}">${esc(b.w)}</button>`).join('') : '<span class="leeg">Tik de woordjes in de goede volgorde</span>';
        $('#blokken').innerHTML = blokken.map(b => `<button class="blok" data-i="${b.i}" ${gekozen.includes(b) ? 'disabled' : ''}>${esc(b.w)}</button>`).join('');
        $$('#zinvak .blok').forEach(x => x.onclick = () => { gekozen.splice(+x.dataset.k, 1); teken(); });
        $$('#blokken .blok').forEach(x => x.onclick = () => { const b = blokken.find(y => y.i === +x.dataset.i); spreek(b.w); gekozen.push(b); teken(); controleer(); });
      };
      const controleer = () => {
        if (gekozen.length < s.zin.length) return;
        const zin = gekozen.map(b => b.w).join(' ');
        if (zin === s.zin.join(' ')) {
          piepGoed(); $('#blokken').innerHTML = ''; $('#zinvak').classList.add('goed');
          P.bubbel('ik', zin); spreekAls('ik', zin); P.reageer('blij'); P.sterErbij($('#zinvak'));
          P.zetCoco('Helemaal goed! Die zin klopt.');
          $('#na').innerHTML = verderKnop(); bindVerder();
        } else {
          fouten++; piepFout(); P.misser(); P.reageer('verward');
          const v = $('#zinvak'); v.classList.remove('schud'); void v.offsetWidth; v.classList.add('schud');
          const eerste = gekozen.findIndex((b, k) => b.w !== s.zin[k]);
          P.zetCoco(`Bijna! Kijk nog eens naar woordje ${eerste + 1}. Het begint met: <b>${esc(s.zin.slice(0, eerste + 1).join(' '))}</b>`);
          later(() => { gekozen = gekozen.slice(0, eerste); teken(); }, 900);
        }
      };
      teken();
    }
  }

  function klaar() {
    zetStand('missieStand', id, null);
    if (sc.intro) {
      S.introGezien = true; bewaar(); P.zetBalk(1);
      return P.feest({ kop: 'Je hebt een beste vriendin! ❤️', tekst: `${vriend()} neemt je vanaf nu overal mee naartoe. Eerste missie: samen naar school.`, sterrenNu: 3,
        knoppen: [{ label: 'Op naar school 🚀', kleur: 'groen', doe: home }] });
    }
    const sterren = fouten <= 1 ? 3 : fouten <= 3 ? 2 : 1;
    if (!sceneSterren(id)) geefXP(50);
    S.scenes = S.scenes || {}; S.scenes[id] = Math.max(S.scenes[id] || 0, sterren); bewaar(); registreerDag(); P.zetBalk(1);
    P.feest({ kop: ['', 'Goed bezig! 👍', 'Heel goed! 🌟', 'Fantastisch! 🏆'][sterren], tekst: `Gesprek gelukt! ${fouten === 0 ? 'Zonder één foutje!' : fouten + (fouten === 1 ? ' foutje' : ' foutjes')} · +${P.telSterren() * 10} XP${CHATS.some(c => c.na === id && !chatKlaar(c)) ? ' · 💬 Nieuw chatbericht!' : ''}`, sterrenNu: sterren,
      knoppen: [{ label: '← Terug', kleur: 'wit', doe: terug }, { label: '🔁 Nog een keer', kleur: 'groen', doe: () => vervangScherm(() => speelScene(id)) }] });
  }

  later(() => { if (bewaard && stap > 0) P.toast('⏯ Verder waar je was'); doeStap(); }, 1300);
}
