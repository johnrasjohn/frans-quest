// Wereld "Met je vriendin op vakantie": strand aan de Rivièra en een nacht op de camping.
// Nieuwe woorden staan als les 5 "extra" in woorden.js.

Object.assign(OBJECTEN, {
  soleil:    { fr: 'le soleil',          nl: 'de zon' },
  mer:       { fr: 'la mer',             nl: 'de zee' },
  plage:     { fr: 'la plage',           nl: 'het strand' },
  parasol:   { fr: 'un parasol',         nl: 'een parasol' },
  serviette: { fr: 'une serviette',      nl: 'een handdoek' },
  creme:     { fr: 'la crème solaire',   nl: 'de zonnecrème' },
  chateau:   { fr: 'un château de sable', nl: 'een zandkasteel' },
  tente:     { fr: 'la tente',           nl: 'de tent' },
  lampe:     { fr: 'une lampe de poche', nl: 'een zaklamp' },
  etoiles:   { fr: 'les étoiles',        nl: 'de sterren' },
  buisson:   { fr: 'un buisson',         nl: 'een struik' },
  herisson:  { fr: 'un hérisson',        nl: 'een egel' },
});

function decorPlage() {
  return `${DEFS}<defs>
    <linearGradient id="g-zee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc4e6"/><stop offset="1" stop-color="#1a7fb8"/></linearGradient>
    <linearGradient id="g-zand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e6b8"/><stop offset="1" stop-color="#e6c487"/></linearGradient>
    <linearGradient id="g-zomerlucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0f0"/><stop offset="1" stop-color="#c9ecff"/></linearGradient></defs>
  <rect width="1000" height="700" fill="url(#g-zomerlucht)"/>
  ${wolk(420, 80, .8)}${wolk(760, 120, .6)}
  <g class="obj" data-obj="soleil"><circle cx="140" cy="90" r="120" fill="url(#g-zon)"/><g class="zonstralen" style="transform-origin:140px 90px">${Array.from({ length: 12 }, (_, k) => `<path d="M140,90 m0,-62 l6,-22 l-12,0Z" fill="#ffd54a" transform="rotate(${k * 30} 140 90)"/>`).join('')}</g><circle cx="140" cy="90" r="46" fill="#ffe27a"/><circle cx="128" cy="80" r="16" fill="#fff6c8" opacity=".7"/></g>
  <path class="meeuw" d="M600,150 q12,-12 24,0 q12,-12 24,0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="obj" data-obj="mer">
    <rect x="0" y="255" width="1000" height="150" fill="url(#g-zee)"/>
    ${[285, 320, 360].map((y, k) => `<path class="golf" style="animation-delay:${-k * 1.3}s" d="M-60,${y} ${Array.from({ length: 14 }, (_, n) => `q20,-10 40,0 q20,10 40,0`).join(' ')}" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none"/>`).join('')}
    <g transform="translate(780 262)"><path d="M0,0 h70 l-12,16 h-46Z" fill="#fff"/><path d="M34,-4 v-56 l26,50Z" fill="#e5484d"/><path d="M30,-4 v-48 l-22,44Z" fill="#fffaf0"/></g>
  </g>
  <g class="obj" data-obj="plage"><path d="M0,392 Q250,370 500,392 T1000,388 V700 H0Z" fill="url(#g-zand)"/>
    ${Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 97) % 1000}" cy="${430 + (k * 53) % 250}" r="2" fill="#c9a56a" opacity=".6"/>`).join('')}</g>
  <path d="M0,395 Q250,378 500,398 T1000,392" stroke="#fff" stroke-width="7" fill="none" opacity=".7" class="golf2"/>
  <g class="obj" data-obj="chateau">
    <ellipse cx="150" cy="490" rx="90" ry="12" fill="url(#g-schaduw)"/>
    <rect x="90" y="430" width="120" height="58" fill="#e8c27a"/><rect x="80" y="400" width="34" height="88" fill="#eccb8a"/><rect x="186" y="400" width="34" height="88" fill="#eccb8a"/><rect x="130" y="385" width="40" height="70" fill="#f0d299"/>
    ${[80, 186, 130].map((x, k) => `<path d="M${x},${k === 2 ? 385 : 400} h${k === 2 ? 40 : 34} v-10 h-8 v6 h-6 v-6 h-6 v6 h-6 v-6 h-${k === 2 ? 14 : 8}Z" fill="#f0d299"/>`).join('')}
    <path d="M150,455 v33 h-14 v-20 a7,7 0 0 1 14,0" fill="#c9a56a"/><path d="M150,385 v-36" stroke="#5a3420" stroke-width="3"/><path d="M150,349 l22,7 -22,7Z" fill="#e5484d"/>
  </g>
  <g class="obj" data-obj="parasol">
    <rect x="806" y="300" width="7" height="200" fill="#8a5a35" transform="rotate(8 810 400)"/>
    <path d="M700,320 Q810,220 930,330 Z" fill="#e5484d"/>${[0, 1, 2].map(k => `<path d="M${740 + k * 64},${292 - (k === 1 ? 14 : 0)} Q${770 + k * 64},300 ${764 + k * 64},330 L${740 + k * 64},330Z" fill="#fff" opacity=".9"/>`).join('')}
  </g>
  <ellipse cx="760" cy="470" rx="140" ry="22" fill="url(#g-schaduw)"/>
  <g class="obj" data-obj="serviette"><path d="M600,450 l170,-10 l30,52 l-170,12Z" fill="#22d3ee"/>${[0, 1, 2].map(k => `<path d="M${628 + k * 44},448 l30,50" stroke="#fff" stroke-width="9" opacity=".8"/>`).join('')}</g>
  <g class="obj" data-obj="creme"><rect x="815" y="440" width="26" height="50" rx="8" fill="#facc15"/><rect x="820" y="430" width="16" height="12" rx="3" fill="#fb923c"/><circle cx="828" cy="465" r="8" fill="#fff"/><path d="M824,465 h8 M828,461 v8" stroke="#fb923c" stroke-width="2"/></g>
  ${sfeer(140, 90, 13)}`;
}

function decorCamping() {
  const r = willekeur(21);
  const sterren = Array.from({ length: 70 }, () => `<circle class="twinkel" cx="${(r() * 1000).toFixed(0)}" cy="${(r() * 230).toFixed(0)}" r="${(1 + r() * 2.2).toFixed(1)}" fill="#fff" style="animation-delay:${(-r() * 3).toFixed(1)}s"/>`).join('');
  const boom = (x, h) => `<path d="M${x},${430 - h} l-48,${h * .45} h24 l-40,${h * .35} h28 l-36,${h * .3} h144 l-36,-${h * .3} h28 l-40,-${h * .35} h24Z" fill="#11162f"/>`;
  return `${DEFS}<defs>
    <linearGradient id="g-nachtlucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b24"/><stop offset=".7" stop-color="#1e2560"/><stop offset="1" stop-color="#3a3478"/></linearGradient>
    <linearGradient id="g-tent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#c2410c"/></linearGradient>
    <radialGradient id="g-vuur"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".4" stop-color="#fb923c" stop-opacity=".6"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient></defs>
  <rect width="1000" height="700" fill="url(#g-nachtlucht)"/>
  <g class="obj" data-obj="etoiles"><rect x="0" y="0" width="1000" height="240" fill="#000" opacity="0"/>${sterren}
    <path d="M240,60 l60,8 l55,-14 l48,22 l60,-6" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" fill="none"/>${[[240, 60], [300, 68], [355, 54], [403, 76], [463, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/>`).join('')}</g>
  <circle cx="860" cy="90" r="40" fill="#fff6d0"/><circle cx="878" cy="80" r="36" fill="url(#g-nachtlucht)"/><circle cx="860" cy="90" r="110" fill="url(#g-gloed)" opacity=".35"/>
  ${boom(60, 260)}${boom(250, 200)}${boom(930, 280)}${boom(760, 190)}
  <rect x="0" y="420" width="1000" height="280" fill="#1c3328"/><path d="M0,425 Q300,405 600,428 T1000,420 V440 H0Z" fill="#244036"/>
  <g class="obj" data-obj="tente">
    <ellipse cx="760" cy="505" rx="170" ry="16" fill="#000" opacity=".35"/>
    <path d="M610,500 L760,300 L910,500Z" fill="url(#g-tent)"/><path d="M760,300 L720,500 H800Z" fill="#7c2d12"/>
    <path d="M760,300 L735,500 H785Z" fill="#ffd36e" opacity=".85"/><circle class="gloei" cx="760" cy="450" r="70" fill="url(#g-gloed)"/>
    <path d="M760,300 v-20" stroke="#5a3420" stroke-width="4"/><path d="M760,280 l20,6 -20,6Z" fill="#22d3ee"/>
  </g>
  <g transform="translate(560 498)"><circle class="gloei" r="90" fill="url(#g-vuur)"/><path d="M-26,8 l52,-12 M-26,-4 l52,12" stroke="#5a3420" stroke-width="8" stroke-linecap="round"/>
    <path class="vlam" d="M0,-4 q-16,-20 -4,-44 q4,18 12,8 q10,20 -8,36Z" fill="#fb923c"/><path class="vlam" style="animation-delay:-.4s" d="M0,-6 q-8,-12 -2,-26 q4,10 8,4 q6,12 -6,22Z" fill="#fff3b0"/></g>
  <g class="obj" data-obj="buisson">
    <circle cx="120" cy="470" r="46" fill="#163a2a"/><circle cx="175" cy="460" r="52" fill="#1b4532"/><circle cx="225" cy="478" r="38" fill="#163a2a"/><circle cx="160" cy="430" r="30" fill="#1f4f39"/>
  </g>
  <g class="obj verborgen" data-obj="herisson">
    <ellipse cx="175" cy="505" rx="44" ry="8" fill="#000" opacity=".3"/>
    <path d="M135,500 q-2,-38 40,-44 q42,4 44,44Z" fill="#6b4a2e"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${142 + k * 8},${478 - Math.sin(k / 8 * Math.PI) * 18} l-4,-14 l8,4Z" fill="#4a3220"/>`).join('')}
    <path d="M212,500 q14,-4 18,-14 q-12,-6 -24,0Z" fill="#d9b48a"/><circle cx="214" cy="488" r="3" fill="#1f2340"/><circle cx="231" cy="487" r="3" fill="#1f2340"/><circle cx="215" cy="487" r="1" fill="#fff"/>
  </g>
  <g class="obj" data-obj="lampe"><rect x="470" y="500" width="46" height="18" rx="6" fill="#facc15" transform="rotate(-12 493 509)"/><rect x="510" y="494" width="14" height="24" rx="3" fill="#eab308" transform="rotate(-12 493 509)"/><circle cx="522" cy="501" r="5" fill="#fffbe0"/></g>
  ${sfeer(500, 0, 17, true)}`;
}

Object.assign(SCENES, {
  plage: { titel: 'Naar het strand', fr: 'À la plage', nl: 'Zon, zee en een zandkasteel', les: 5, decor: decorPlage, zoom: 1.12,
    schatten: [[880, 545], [930, 345], [560, 215]],
    cast: { lea: { x: 330, y: 520, s: 0.7 }, ik: { x: 480, y: 520, s: 0.7 } },
    stappen: [
      { t: 'verteller', nl: 'Zomervakantie! ☀️ Je gaat met Léa en haar ouders naar de Côte d\'Azur, in het zuiden van Frankrijk.' },
      { t: 'zeg', wie: 'lea', fr: 'Il fait beau! Et il fait chaud!', nl: 'Het is mooi weer! En het is warm!' },
      { t: 'zoek', vraag: 'Tik op de zon. ☀️', doel: 'soleil' },
      { t: 'zeg', wie: 'lea', fr: 'Voilà la plage! Et voilà la mer!', nl: 'Kijk, het strand! En daar is de zee!' },
      { t: 'keuze', vraag: 'Jij vindt het ook heerlijk warm. Wat zeg je?', opties: [
        { fr: 'Oui, il fait chaud!', goed: true },
        { fr: "J'ai peur!", uitleg: 'Waarom zou je bang zijn? 😄 Zeg dat het warm is.' },
        { fr: 'Bonne nuit!', uitleg: 'Bonne nuit is welterusten. Het is midden op de dag! ☀️' } ] },
      { t: 'zeg', wie: 'lea', fr: 'Attention! La crème solaire!', nl: 'Pas op! Zonnecrème!' },
      { t: 'zoek', vraag: 'Waar is de zonnecrème? Tik erop.', doel: 'creme' },
      { t: 'zeg', wie: 'lea', fr: 'On va nager?', nl: 'Gaan we zwemmen?' },
      { t: 'keuze', vraag: 'Jij hebt zin om te zwemmen! Wat zeg je?', opties: [
        { fr: 'Oui! Allons-y!', goed: true },
        { fr: 'Non, merci.', uitleg: 'Echt niet? Met deze hitte? 🥵 Zeg ja!' },
        { fr: "C'est combien?", uitleg: 'Zwemmen in zee is gratis! 😂' } ] },
      { t: 'zoek', vraag: 'Leg eerst je handdoek klaar. Tik op de handdoek.', doel: 'serviette' },
      { t: 'verteller', nl: 'Jullie rennen de zee in... PLONS! 🌊' },
      { t: 'zeg', wie: 'lea', fr: "Brrr! L'eau est froide!", nl: 'Brrr! Het water is koud!' },
      { t: 'puzzel', vraag: 'Jij vindt het ook koud! Zeg: Het water is koud!', zin: ["L'eau", 'est', 'froide!'], extra: ['chaud', 'la'] },
      { t: 'zeg', wie: 'lea', fr: 'On fait un château de sable?', nl: 'Maken we een zandkasteel?' },
      { t: 'zoek', vraag: 'Jullie bouwen een zandkasteel. Tik erop!', doel: 'chateau' },
      { t: 'verteller', nl: 'Het mooiste zandkasteel van het hele strand! 🏰 Wat een topdag.' },
    ] },
  camping: { titel: 'Een nacht op de camping', fr: 'Bonne nuit!', nl: 'Sterren, een zaklamp en... een geluid', les: 5, decor: decorCamping, zoom: 1.12, nacht: true,
    schatten: [[470, 250], [690, 195], [960, 470]],
    cast: { lea: { x: 300, y: 520, s: 0.7 }, ik: { x: 450, y: 520, s: 0.7 } },
    stappen: [
      { t: 'verteller', nl: 'Het is nacht op de camping. 🌙 Jij en Léa slapen samen in een tent. Buiten is het donker...' },
      { t: 'zeg', wie: 'lea', fr: 'C\'est la nuit! Regarde les étoiles!', nl: 'Het is nacht! Kijk naar de sterren!' },
      { t: 'zoek', vraag: 'Tik op de sterren. ✨', doel: 'etoiles' },
      { t: 'zeg', wie: 'lea', fr: 'Tu as une lampe de poche?', nl: 'Heb jij een zaklamp?' },
      { t: 'zoek', vraag: 'Waar ligt de zaklamp? Tik erop. 🔦', doel: 'lampe' },
      { t: 'keuze', vraag: 'Geef de zaklamp aan Léa. Wat zeg je?', opties: [
        { fr: 'Oui! Voilà!', goed: true },
        { fr: 'Non, merci.', uitleg: 'Je hebt hem toch? Geef hem maar! 🔦' },
        { fr: 'Bon appétit!', uitleg: 'Haha, het is geen eten! 😂' } ] },
      { t: 'verteller', nl: 'KRRR... KRRR... Opeens hoor je een raar geluid vlak bij de tent! 😱' },
      { t: 'zeg', wie: 'lea', fr: "J'ai peur! Qu'est-ce que c'est?", nl: 'Ik ben bang! Wat is dat?' },
      { t: 'keuze', vraag: 'Jij bent ook bang! Wat zeg je?', opties: [
        { fr: "Oui! J'ai peur!", goed: true },
        { fr: 'Il fait chaud!', uitleg: 'Het gaat nu niet over het weer! 😅 Zeg dat je ook bang bent.' },
        { fr: 'Allons-y!', uitleg: 'Durf jij zomaar naar buiten?! 😳 Zeg eerst dat je bang bent.' } ] },
      { t: 'zoek', vraag: 'Schijn met de zaklamp. Waar komt het geluid vandaan? Tik op de struik!', doel: 'buisson', onthul: 'herisson' },
      { t: 'zeg', wie: 'lea', fr: "Oh! C'est un hérisson!", nl: 'Oh! Het is een egel!' },
      { t: 'puzzel', vraag: 'Zeg: Ja, hij is schattig!', zin: ['Oui,', "c'est", 'mignon!'], extra: ['froide', 'peur'] },
      { t: 'zeg', wie: 'lea', fr: 'Bonne nuit, petit hérisson!', nl: 'Welterusten, kleine egel!' },
      { t: 'keuze', vraag: 'Tijd om te slapen. Wat zeg je tegen Léa?', opties: [
        { fr: 'Bonne nuit! Dors bien!', goed: true },
        { fr: 'Bonjour!', uitleg: 'Bonjour zeg je overdag. Het is nacht! 🌙' },
        { fr: 'On va nager?', uitleg: 'Nu? In het donker? 😂 Wens haar welterusten.' } ] },
      { t: 'zeg', wie: 'lea', fr: 'Dors bien!', nl: 'Slaap lekker!' },
      { t: 'verteller', nl: 'Zzzz... 😴 Wat een avontuur. Deze vakantie met Léa vergeet je nooit meer!' },
    ] },
});

Object.assign(SCENE_WOORDEN, {
  plage: ['la plage', 'la mer', 'le soleil', 'Il fait beau!', 'Il fait chaud!', 'la crème solaire', 'un maillot de bain', 'une serviette', 'On va nager?', 'Allons-y!', "L'eau est froide!", 'un château de sable'],
  camping: ['la nuit', 'les étoiles', 'la tente', 'une lampe de poche', "J'ai peur!", "Qu'est-ce que c'est?", 'un hérisson', "C'est mignon!", 'Bonne nuit!', 'Dors bien!'],
});

WERELDEN.find(w => w.id === 'vacances').scenes = ['plage', 'camping'];
