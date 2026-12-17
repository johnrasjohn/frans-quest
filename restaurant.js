// Wereld "Met je vriendin uit eten": bistro, de ober en twee missies.
// Nieuwe woorden (niet uit de schoolkaartjes) staan als les 4 "extra" in woorden.js.

PERSONEN.serveur = { naam: 'Le serveur', huid: '#e8b896', haar: '#2a1d17', stijl: 'kort', shirt: '#f4f2ff', broek: '#1f2340', ogen: '#3b2a1a', schoen: '#1f2340',
  print: 'strik', baard: true, stemmen: [/Henri/i, /Remy/i], pitch: 0.85, hoi: ['Bonsoir!', 'Bon appétit!', 'Voilà!'] };

Object.assign(OBJECTEN, {
  carte:     { fr: 'la carte',        nl: 'de menukaart' },
  table:     { fr: 'une table',       nl: 'een tafel' },
  pizza:     { fr: 'une pizza',       nl: 'een pizza' },
  frites:    { fr: 'des frites',      nl: 'frietjes' },
  glace:     { fr: 'une glace',       nl: 'een ijsje' },
  croissant: { fr: 'un croissant',    nl: 'een croissant' },
  coca:      { fr: 'un coca',         nl: 'een cola' },
  eau:       { fr: "de l'eau",        nl: 'water' },
  jus:       { fr: "un jus d'orange", nl: 'een sinaasappelsap' },
});

function decorResto() {
  const tegels = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) if ((r + c) % 2) tegels.push(`<rect x="${c * 75 - (r % 2) * 10}" y="${430 + r * 45}" width="75" height="45" fill="#3a3f55" opacity=".55"/>`);
  const lampjes = Array.from({ length: 16 }, (_, k) => { const x = 20 + k * 62, y = 40 + Math.sin(k / 15 * Math.PI) * 30; return `<circle cx="${x}" cy="${y}" r="7" fill="#ffe7a0"/><circle class="gloei" cx="${x}" cy="${y}" r="22" fill="url(#g-gloed)" style="animation-delay:${-k * .3}s"/>`; }).join('');
  return `${DEFS}
  <defs><linearGradient id="g-bistro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcb6"/><stop offset="1" stop-color="#e3b98a"/></linearGradient>
  <linearGradient id="g-nacht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2452"/><stop offset="1" stop-color="#4a3a7a"/></linearGradient>
  <linearGradient id="g-bord" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3b35"/><stop offset="1" stop-color="#1f2824"/></linearGradient></defs>
  <rect width="1000" height="700" fill="url(#g-bistro)"/>
  <rect x="0" y="330" width="1000" height="100" fill="#7a4a2e"/><rect x="0" y="326" width="1000" height="8" fill="#5a3420"/>
  <rect x="0" y="430" width="1000" height="270" fill="#e9e2d6"/>${tegels.join('')}
  ${[300, 460].map(x => `<rect x="${x}" y="110" width="120" height="150" rx="8" fill="url(#g-nacht)" stroke="#fffaf2" stroke-width="7"/><path d="M${x + 60},110 v150 M${x},185 h120" stroke="#fffaf2" stroke-width="5"/><circle cx="${x + 30}" cy="140" r="2" fill="#fff"/><circle cx="${x + 92}" cy="132" r="2" fill="#fff"/><circle cx="${x + 80}" cy="220" r="1.6" fill="#fff"/>`).join('')}
  <circle cx="390" cy="140" r="13" fill="#fff6d0"/><circle cx="396" cy="136" r="11" fill="url(#g-nacht)"/>
  <path d="M0,40 Q500,95 1000,40" stroke="#4b3a2a" stroke-width="2" fill="none"/>${lampjes}
  <g class="obj" data-obj="carte">
    <rect x="50" y="100" width="210" height="190" rx="8" fill="#8a5a35"/><rect x="60" y="110" width="190" height="170" rx="4" fill="url(#g-bord)"/>
    <g font-family="Segoe Print,Comic Sans MS,cursive" fill="#f4f2ff" font-size="20"><text x="155" y="142" text-anchor="middle" font-size="26" font-weight="700">LA CARTE</text>
    <text x="78" y="180">Pizza ........ 10€</text><text x="78" y="208">Frites ......... 4€</text><text x="78" y="236">Glace .......... 3€</text><text x="78" y="264">Croissant ... 2€</text></g>
  </g>
  <g class="obj" data-obj="table">
    <ellipse cx="170" cy="470" rx="110" ry="10" fill="url(#g-schaduw)"/>
    <path d="M70,390 h200 l20,40 h-240Z" fill="#e5484d"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${80 + k * 34},390 h17 l3,40 h-17Z" fill="#fff" opacity=".85"/>`).join('')}
    <rect x="160" y="430" width="16" height="40" fill="#5a3420"/><rect x="130" y="466" width="76" height="8" rx="3" fill="#5a3420"/>
    <rect x="150" y="372" width="12" height="20" rx="3" fill="#fff" opacity=".9"/><circle cx="156" cy="368" r="6" fill="#ffd36e"/><circle class="gloei" cx="156" cy="368" r="24" fill="url(#g-gloed)"/>
  </g>
  <rect x="600" y="300" width="400" height="130" fill="#8a5a35"/><rect x="590" y="292" width="420" height="14" rx="4" fill="#5a3420"/>
  <rect x="600" y="130" width="400" height="12" fill="#5a3420"/><rect x="600" y="210" width="400" height="12" fill="#5a3420"/>
  <g class="obj" data-obj="coca"><rect x="630" y="88" width="30" height="42" rx="6" fill="#e5484d"/><rect x="630" y="100" width="30" height="8" fill="#fff" opacity=".8"/><rect x="668" y="88" width="30" height="42" rx="6" fill="#e5484d"/><rect x="668" y="100" width="30" height="8" fill="#fff" opacity=".8"/></g>
  <g class="obj" data-obj="eau"><path d="M735,130 v-42 q0,-10 8,-14 v-10 h12 v10 q8,4 8,14 v42Z" fill="#8fd0ff" opacity=".9"/><path d="M780,130 v-42 q0,-10 8,-14 v-10 h12 v10 q8,4 8,14 v42Z" fill="#8fd0ff" opacity=".9"/></g>
  <g class="obj" data-obj="jus"><rect x="840" y="76" width="40" height="54" rx="4" fill="#fb923c"/><circle cx="860" cy="102" r="11" fill="#ffd36e"/><rect x="890" y="76" width="40" height="54" rx="4" fill="#fb923c"/><circle cx="910" cy="102" r="11" fill="#ffd36e"/></g>
  <g class="obj" data-obj="croissant"><path d="M640,200 q30,-40 64,0 q-10,10 -32,6 q-22,4 -32,-6Z" fill="#e8a64a"/><path d="M656,190 l6,12 M672,184 v18 M688,190 l-6,12" stroke="#b9772a" stroke-width="3"/></g>
  <g class="obj" data-obj="pizza"><ellipse cx="660" cy="282" rx="48" ry="13" fill="#e8a64a"/><ellipse cx="660" cy="279" rx="40" ry="10" fill="#e5484d"/>${[[645, 277], [668, 281], [680, 275], [652, 284]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff6d0"/>`).join('')}</g>
  <g class="obj" data-obj="frites"><path d="M760,292 l-8,-46 h44 l-8,46Z" fill="#e5484d"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${758 + k * 7}" y="${226 + (k % 2) * 6}" width="5" height="26" rx="2" fill="#ffd36e"/>`).join('')}</g>
  <g class="obj" data-obj="glace"><path d="M860,292 l-16,-44 h32Z" fill="#d9a06a"/><circle cx="852" cy="240" r="13" fill="#f9a8d4"/><circle cx="868" cy="240" r="13" fill="#fff6d0"/><circle cx="860" cy="226" r="13" fill="#a3e635"/></g>
  <g class="obj" data-obj="croissant"><path d="M920,292 q30,-40 64,0 q-10,10 -32,6 q-22,4 -32,-6Z" fill="#e8a64a"/></g>
  ${[200, 800].map(x => `<path d="M${x},0 v60" stroke="#4b3a2a" stroke-width="3"/><path d="M${x - 26},84 q26,-34 52,0Z" fill="#2f3350"/><circle class="gloei" cx="${x}" cy="90" r="60" fill="url(#g-gloed)"/>`).join('')}
  ${sfeer(500, 0, 11, true)}`;
}

Object.assign(SCENES, {
  resto1: { titel: 'Een tafel voor twee', fr: 'Une table pour deux', nl: 'Drinken bestellen', les: 4, decor: decorResto, zoom: 1.12,
    schatten: [[30, 520], [560, 250], [975, 160]],
    cast: { lea: { x: 330, y: 520, s: 0.68 }, ik: { x: 470, y: 520, s: 0.68 }, serveur: { x: 700, y: 520, s: 0.72 } },
    stappen: [
      { t: 'verteller', nl: 'Zaterdagavond! Léa neemt je mee naar haar lievelingsrestaurant. Je rammelt van de honger. 😋' },
      { t: 'zeg', wie: 'serveur', fr: 'Bonsoir! Une table pour deux?', nl: 'Goedenavond! Een tafel voor twee?' },
      { t: 'keuze', vraag: 'Wat zeg je tegen de ober?', opties: [
        { fr: "Oui, s'il vous plaît.", goed: true },
        { fr: 'Non, au revoir!', uitleg: 'Dan ga je met honger naar huis! 😄' },
        { fr: 'Bon appétit!', uitleg: 'Bon appétit zeg je pas als het eten op tafel staat.' } ] },
      { t: 'zeg', wie: 'serveur', fr: 'Voilà la table. Et voilà la carte!', nl: 'Hier is de tafel. En daar is de menukaart!' },
      { t: 'zoek', vraag: 'Waar hangt de menukaart? Tik erop.', doel: 'carte' },
      { t: 'zeg', wie: 'lea', fr: "J'ai soif! Et toi?", nl: 'Ik heb dorst! En jij?' },
      { t: 'keuze', vraag: 'Jij hebt ook dorst. Wat zeg je?', opties: [
        { fr: "Oui, j'ai soif!", goed: true },
        { fr: "Oui, j'ai faim!", uitleg: "J'ai faim is ik heb honger. Je wil iets drinken: dorst." },
        { fr: 'Merci!', uitleg: 'Merci is dank je. Léa vraagt of jij ook dorst hebt.' } ] },
      { t: 'zeg', wie: 'serveur', fr: 'Et pour vous, mademoiselle?', nl: 'En voor u, juffrouw?' },
      { t: 'zeg', wie: 'lea', fr: "Je voudrais un coca, s'il vous plaît.", nl: 'Ik wil graag een cola, alstublieft.' },
      { t: 'zeg', wie: 'serveur', fr: 'Et pour vous?', nl: 'En voor u?' },
      { t: 'puzzel', vraag: 'Bestel een sinaasappelsap.', zin: ['Je', 'voudrais', 'un', 'jus', "d'orange."], extra: ['coca', 'des'] },
      { t: 'zeg', wie: 'serveur', fr: "Un jus d'orange. Très bien!", nl: 'Een sinaasappelsap. Heel goed!' },
      { t: 'zoek', vraag: 'De ober pakt jullie drankjes. Tik op het sinaasappelsap.', doel: 'jus' },
      { t: 'keuze', vraag: 'De ober brengt de drankjes. Wat zeg je?', opties: [
        { fr: 'Merci!', goed: true },
        { fr: "S'il vous plaît!", uitleg: 'Alstublieft zeg je als je iets vraagt. Nu bedank je hem.' },
        { fr: 'Bonsoir!', uitleg: 'Bonsoir is goedenavond. Die had je al gezegd!' } ] },
      { t: 'verteller', nl: 'Proost! 🥤 Nu nog eten... maar dat is voor de volgende missie.' },
    ] },
  resto2: { titel: 'Smakelijk!', fr: 'Bon appétit!', nl: 'Eten bestellen en betalen', les: 4, decor: decorResto, zoom: 1.12,
    schatten: [[250, 120], [940, 470], [540, 430]],
    cast: { lea: { x: 330, y: 520, s: 0.68 }, ik: { x: 470, y: 520, s: 0.68 }, serveur: { x: 700, y: 520, s: 0.72 } },
    stappen: [
      { t: 'verteller', nl: 'De glazen zijn leeg. Tijd om te eten!' },
      { t: 'zeg', wie: 'lea', fr: "J'ai faim!", nl: 'Ik heb honger!' },
      { t: 'zeg', wie: 'serveur', fr: 'Et pour vous? Une pizza? Des frites?', nl: 'En voor u? Een pizza? Frietjes?' },
      { t: 'zoek', vraag: 'Jij wil frietjes. Tik op de frietjes.', doel: 'frites' },
      { t: 'keuze', vraag: 'Bestel de frietjes.', opties: [
        { fr: "Je voudrais des frites, s'il vous plaît.", goed: true },
        { fr: 'Je voudrais une glace.', uitleg: 'Een ijsje is voor het toetje! 🍦 Eerst de frietjes.' },
        { fr: 'Des frites? Non!', uitleg: 'Maar je wilde toch frietjes? 😄' } ] },
      { t: 'zeg', wie: 'lea', fr: 'Moi, je voudrais une pizza!', nl: 'Ik wil graag een pizza!' },
      { t: 'zoek', vraag: 'Tik op de pizza van Léa.', doel: 'pizza' },
      { t: 'zeg', wie: 'serveur', fr: 'Voilà! Bon appétit!', nl: 'Alsjeblieft! Smakelijk!' },
      { t: 'keuze', vraag: 'Het eten staat op tafel. Wat zeg je tegen Léa?', opties: [
        { fr: 'Bon appétit!', goed: true },
        { fr: "L'addition!", uitleg: 'Je hebt nog niet eens gegeten! 😂' },
        { fr: 'Au revoir!', uitleg: 'Ga je nu al weg? Wens haar smakelijk.' } ] },
      { t: 'zeg', wie: 'lea', fr: "Mmm... c'est délicieux!", nl: 'Mmm... het is heerlijk!' },
      { t: 'puzzel', vraag: 'Zeg dat jouw frietjes ook heerlijk zijn.', zin: ['Oui,', "c'est", 'délicieux!'], extra: ['faim', 'merci'] },
      { t: 'zoek', vraag: 'Nog plek voor een toetje? Tik op het ijsje! 🍦', doel: 'glace' },
      { t: 'verteller', nl: 'Buikje rond! Tijd om te betalen.' },
      { t: 'keuze', vraag: 'Vraag de rekening.', opties: [
        { fr: "L'addition, s'il vous plaît.", goed: true },
        { fr: 'Bon appétit!', uitleg: 'Jullie zijn al klaar met eten. Vraag de rekening.' },
        { fr: "J'ai soif!", uitleg: 'Nog meer drinken? Vraag de rekening.' } ] },
      { t: 'zeg', wie: 'serveur', fr: "Voilà l'addition.", nl: 'Hier is de rekening.' },
      { t: 'keuze', vraag: 'Vraag hoeveel het kost.', opties: [
        { fr: "C'est combien?", goed: true },
        { fr: "C'est délicieux?", uitleg: 'Haha, dat weet je al! Vraag de prijs.' },
        { fr: 'Où ça?', uitleg: 'Où ça = waar dan. Vraag hoeveel het kost.' } ] },
      { t: 'zeg', wie: 'serveur', fr: "Vingt euros, s'il vous plaît.", nl: 'Twintig euro, alstublieft.' },
      { t: 'keuze', vraag: 'Je betaalt. Bedank de ober en neem afscheid.', opties: [
        { fr: 'Merci! Au revoir!', goed: true },
        { fr: 'Bonjour!', uitleg: 'Bonjour zeg je als je binnenkomt. Nu ga je weg.' },
        { fr: 'Bon appétit!', uitleg: 'Jullie hebben al gegeten! Bedank hem en zeg gedag.' } ] },
      { t: 'zeg', wie: 'serveur', fr: 'Merci! Bonne soirée!', nl: 'Bedankt! Fijne avond!' },
      { t: 'verteller', nl: 'Wat een avond! Je hebt alles in het Frans besteld. Léa is trots op je. ❤️' },
    ] },
});

Object.assign(SCENE_WOORDEN, {
  resto1: ['Bonsoir!', 'le restaurant', 'un serveur', 'une table', 'Une table pour deux?', 'la carte', "J'ai soif!", 'Je voudrais...', "s'il vous plaît", 'merci', 'un coca', "de l'eau", "un jus d'orange", 'Et pour vous?'],
  resto2: ["J'ai faim!", 'une pizza', 'des frites', 'une glace', 'un croissant', 'Bon appétit!', "C'est délicieux!", "L'addition, s'il vous plaît.", "C'est combien?"],
});

// schatten in de bestaande werelden
SCENES.cour.schatten = [[205, 232], [935, 300], [395, 470]];
SCENES.rue.schatten = [[188, 210], [700, 395], [975, 470]];
SCENES.diner.schatten = [[95, 430], [600, 250], [930, 210]];

WERELDEN.find(w => w.id === 'resto').scenes = ['resto1', 'resto2'];
