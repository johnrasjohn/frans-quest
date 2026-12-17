// Kortere, afwisselendere missies (ongeveer 10 stappen). Overschrijft de stappen uit werelden.js,
// restaurant.js en vakantie.js. Extra staptypes:
//  luister: iemand zegt iets zonder tekst in beeld, jij kiest wat het betekent (eerste optie = goed)
//  typ    : jij typt een kort Frans antwoord (accenten mogen bijna goed)

SCENES.cour.stappen = [
  { t: 'verteller', nl: 'Je eerste schooldag in Frankrijk! Spannend. Gelukkig loopt Léa met je mee.' },
  { t: 'zeg', wie: 'lea', fr: 'Salut! Ça va?', nl: 'Hoi! Gaat het?' },
  { t: 'keuze', vraag: 'Wat zeg je terug?', opties: [
    { fr: 'Salut! Ça va bien.', goed: true },
    { fr: 'Au revoir!', uitleg: "Au revoir is tot ziens. Je bent er net!" },
    { fr: 'Non, à demain.', uitleg: "Dat betekent 'nee, tot morgen'. Léa vraagt hoe het gaat." } ] },
  { t: 'zeg', wie: 'hugo', kom: true, fr: 'Bonjour! Comment ça va?', nl: 'Goeiedag! Hoe gaat het?' },
  { t: 'typ', vraag: 'Hugo vraagt hoe het gaat. Typ in het Frans: <b>heel goed</b>', antwoord: 'très bien', zeg: 'Ça va très bien!' },
  { t: 'luister', wie: 'lea', fr: "Voilà l'école!", nl: 'Kijk, daar is de school!', opties: ['Kijk, daar is de school!', 'Tot morgen op school!', 'Waar is de school?'] },
  { t: 'zoek', vraag: 'Tik op de school.', doel: 'ecole' },
  { t: 'verteller', geluid: 'bel', nl: '🔔 De schoolbel gaat! De schooldag zit erop.' },
  { t: 'keuze', vraag: 'Je ziet Léa en Hugo morgen weer. Wat zeg je?', opties: [
    { fr: 'À demain!', goed: true },
    { fr: 'À ce soir!', uitleg: "À ce soir is tot vanavond. Je ziet ze pas morgen." },
    { fr: 'Bonjour!', uitleg: 'Bonjour zeg je als je iemand begroet, niet bij het afscheid.' } ] },
  { t: 'zeg', wie: 'lea', fr: 'À demain! Salut!', nl: 'Tot morgen! Dag!' },
];

SCENES.rue.stappen = [
  { t: 'verteller', nl: 'Na school laat Léa je de stad zien. Hugo loopt een stukje mee.' },
  { t: 'zeg', wie: 'hugo', fr: 'Moi, je vais à la maison. Et toi? Tu vas où?', nl: 'Ik ga naar huis. En jij? Waar ga jij naartoe?' },
  { t: 'zoek', vraag: 'Jij gaat naar de winkel. Tik op de winkel.', doel: 'magasin' },
  { t: 'puzzel', vraag: 'Zeg tegen Hugo: Ik ga naar de winkel. (Tip: à + le = au)', zin: ['Je', 'vais', 'au', 'magasin.'], extra: ['la', 'va'] },
  { t: 'luister', wie: 'lea', fr: 'Et moi, je vais à la gare.', nl: 'En ik ga naar het station.', opties: ['En ik ga naar het station.', 'En ik ga naar huis.', 'Ik ben in het station.'] },
  { t: 'keuze', vraag: 'Hugo vraagt waar Léa naartoe gaat. Help hem!', opties: [
    { fr: 'Elle va à la gare.', goed: true },
    { fr: 'Il va à la gare.', uitleg: 'Léa is een meisje, dus zeg je elle, niet il.' },
    { fr: 'Elle va au magasin.', uitleg: 'Nee, jij gaat naar de winkel. Léa gaat naar het station.' } ] },
  { t: 'zoek', vraag: 'Tik op het huis van Hugo.', doel: 'maison' },
  { t: 'typ', vraag: 'Neem afscheid. Typ in het Frans: <b>tot binnenkort</b>', antwoord: 'à bientôt', zeg: 'À bientôt!' },
  { t: 'zeg', wie: 'hugo', fr: 'À bientôt! Salut!', nl: 'Tot binnenkort! Dag!' },
];

SCENES.diner.stappen = [
  { t: 'verteller', nl: 'Je eet mee bij Léa. Jullie hangen samen in de woonkamer. Dan roept haar mama...' },
  { t: 'zeg', wie: 'maman', fr: 'Le dîner est prêt! Tu es où?', nl: 'Het eten is klaar! Waar ben jij?' },
  { t: 'puzzel', vraag: 'Zeg: Ik ben in de woonkamer.', zin: ['Je', 'suis', 'dans', 'le', 'séjour.'], extra: ['vais', 'garage'] },
  { t: 'luister', wie: 'maman', fr: 'Et papa? Il est où?', nl: 'En papa? Waar is hij?', opties: ['En papa? Waar is hij?', 'Papa is in de garage.', 'Is papa klaar?'] },
  { t: 'zoek', vraag: 'Zoek papa! Tik op de kamer waar hij zit.', doel: 'garage', toon: 'papa', fout: 'Daar is papa niet. Zoek verder!' },
  { t: 'keuze', vraag: 'Vertel de mama van Léa waar papa is.', opties: [
    { fr: 'Il est dans le garage.', goed: true },
    { fr: 'Elle est dans le garage.', uitleg: 'Papa is een man, dus zeg je il.' },
    { fr: 'Il est dans le bureau.', uitleg: 'Kijk nog eens goed: papa staat bij de auto.' } ] },
  { t: 'zeg', wie: 'papa', fr: 'Oui, je suis ici! Un instant!', nl: 'Ja, ik ben hier! Een ogenblik!' },
  { t: 'keuze', vraag: 'Mama vraagt: "Vous êtes là?" Wat zeg je?', opties: [
    { fr: 'Oui, nous sommes là!', goed: true },
    { fr: 'Pourquoi?', uitleg: "Pourquoi betekent 'waarom'. Mama wil weten of jullie er zijn." },
    { fr: 'Non, au revoir!', uitleg: 'Haha, dan krijg je geen eten! Zeg dat jullie er zijn.' } ] },
  { t: 'verteller', nl: 'Bon appétit! Je hebt een heel gesprek gevoerd met de familie van Léa. ❤️' },
];

SCENES.resto1.stappen = [
  { t: 'verteller', nl: 'Zaterdagavond! Léa neemt je mee naar haar lievelingsrestaurant. 😋' },
  { t: 'zeg', wie: 'serveur', fr: 'Bonsoir! Une table pour deux?', nl: 'Goedenavond! Een tafel voor twee?' },
  { t: 'keuze', vraag: 'Wat zeg je tegen de ober?', opties: [
    { fr: "Oui, s'il vous plaît.", goed: true },
    { fr: 'Non, au revoir!', uitleg: 'Dan ga je met honger naar huis! 😄' },
    { fr: 'Bon appétit!', uitleg: 'Bon appétit zeg je pas als het eten op tafel staat.' } ] },
  { t: 'zoek', vraag: 'Waar hangt de menukaart? Tik erop.', doel: 'carte' },
  { t: 'luister', wie: 'lea', fr: "J'ai soif! Et toi?", nl: 'Ik heb dorst! En jij?', opties: ['Ik heb dorst! En jij?', 'Ik heb honger! En jij?', 'Ik ben moe! En jij?'] },
  { t: 'zeg', wie: 'lea', fr: "Je voudrais un coca, s'il vous plaît.", nl: 'Ik wil graag een cola, alstublieft.' },
  { t: 'puzzel', vraag: 'Bestel jij een sinaasappelsap.', zin: ['Je', 'voudrais', 'un', 'jus', "d'orange."], extra: ['coca', 'des'] },
  { t: 'zoek', vraag: 'De ober pakt de drankjes. Tik op het sinaasappelsap.', doel: 'jus' },
  { t: 'typ', vraag: 'De ober brengt jullie drankjes. Bedank hem! Typ: <b>dank je</b>', antwoord: 'merci', zeg: 'Merci!' },
  { t: 'verteller', nl: 'Proost! 🥤 En nu... eten! Dat is de volgende missie.' },
];

SCENES.resto2.stappen = [
  { t: 'zeg', wie: 'lea', fr: "J'ai faim!", nl: 'Ik heb honger!' },
  { t: 'zeg', wie: 'serveur', fr: 'Et pour vous? Une pizza? Des frites?', nl: 'En voor u? Een pizza? Frietjes?' },
  { t: 'zoek', vraag: 'Jij wil frietjes. Tik op de frietjes.', doel: 'frites' },
  { t: 'keuze', vraag: 'Bestel de frietjes.', opties: [
    { fr: "Je voudrais des frites, s'il vous plaît.", goed: true },
    { fr: 'Je voudrais une glace.', uitleg: 'Een ijsje is voor het toetje! 🍦 Eerst de frietjes.' },
    { fr: 'Des frites? Non!', uitleg: 'Maar je wilde toch frietjes? 😄' } ] },
  { t: 'zoek', vraag: 'Léa neemt pizza. Tik op de pizza.', doel: 'pizza' },
  { t: 'luister', wie: 'lea', fr: "Mmm... c'est délicieux!", nl: 'Mmm... het is heerlijk!', opties: ['Mmm... het is heerlijk!', 'Mmm... het is koud!', 'Mmm... ik heb honger!'] },
  { t: 'zoek', vraag: 'Nog plek voor een toetje? Tik op het ijsje! 🍦', doel: 'glace' },
  { t: 'keuze', vraag: 'Buikje rond! Vraag de rekening.', opties: [
    { fr: "L'addition, s'il vous plaît.", goed: true },
    { fr: 'Bon appétit!', uitleg: 'Jullie zijn al klaar met eten. Vraag de rekening.' },
    { fr: "J'ai soif!", uitleg: 'Nog meer drinken? Vraag de rekening.' } ] },
  { t: 'typ', vraag: 'Vraag hoeveel het kost. Typ: <b>hoeveel kost het?</b>', antwoord: "c'est combien", alt: ['cest combien'], zeg: "C'est combien?" },
  { t: 'zeg', wie: 'serveur', fr: "Vingt euros, s'il vous plaît.", nl: 'Twintig euro, alstublieft.' },
  { t: 'keuze', vraag: 'Je betaalt. Bedank de ober en neem afscheid.', opties: [
    { fr: 'Merci! Au revoir!', goed: true },
    { fr: 'Bonjour!', uitleg: 'Bonjour zeg je als je binnenkomt. Nu ga je weg.' },
    { fr: 'Bon appétit!', uitleg: 'Jullie hebben al gegeten! Bedank hem en zeg gedag.' } ] },
];

SCENES.plage.stappen = [
  { t: 'verteller', nl: "Zomervakantie aan de Côte d'Azur! ☀️ Je bent met Léa en haar ouders aan zee." },
  { t: 'zeg', wie: 'lea', fr: 'Il fait beau! Et il fait chaud!', nl: 'Het is mooi weer! En het is warm!' },
  { t: 'zoek', vraag: 'Tik op de zon. ☀️', doel: 'soleil' },
  { t: 'luister', wie: 'lea', fr: 'Attention! La crème solaire!', nl: 'Pas op! Zonnecrème!', opties: ['Pas op! Zonnecrème!', 'Kijk! Een zandkasteel!', 'Kom! De zee in!'] },
  { t: 'zoek', vraag: 'Waar is de zonnecrème? Tik erop.', doel: 'creme' },
  { t: 'keuze', vraag: 'Léa vraagt: "On va nager?" Wat zeg je?', opties: [
    { fr: 'Oui! Allons-y!', goed: true },
    { fr: 'Non, merci.', uitleg: 'Echt niet? Met deze hitte? 🥵 Zeg ja!' },
    { fr: "C'est combien?", uitleg: 'Zwemmen in zee is gratis! 😂' } ] },
  { t: 'verteller', nl: 'Jullie rennen de zee in... PLONS! 🌊' },
  { t: 'typ', vraag: 'Brrr! Het water is ijskoud! Typ het Franse woord voor <b>koud</b>.', antwoord: 'froide', alt: ['froid'], zeg: "L'eau est froide!" },
  { t: 'zoek', vraag: 'Bouw samen een zandkasteel. Tik erop!', doel: 'chateau' },
  { t: 'verteller', nl: 'Het mooiste zandkasteel van het hele strand! 🏰' },
];

SCENES.camping.stappen = [
  { t: 'verteller', nl: 'Nacht op de camping. 🌙 Jij en Léa slapen samen in een tent.' },
  { t: 'zeg', wie: 'lea', fr: "C'est la nuit! Regarde les étoiles!", nl: 'Het is nacht! Kijk naar de sterren!' },
  { t: 'zoek', vraag: 'Tik op de sterren. ✨', doel: 'etoiles' },
  { t: 'luister', wie: 'lea', fr: 'Tu as une lampe de poche?', nl: 'Heb jij een zaklamp?', opties: ['Heb jij een zaklamp?', 'Heb jij een tent?', 'Ben jij bang?'] },
  { t: 'zoek', vraag: 'Waar ligt de zaklamp? Tik erop. 🔦', doel: 'lampe' },
  { t: 'verteller', nl: 'KRRR... KRRR... Opeens hoor je een raar geluid vlak bij de tent! 😱' },
  { t: 'zeg', wie: 'lea', fr: "J'ai peur! Qu'est-ce que c'est?", nl: 'Ik ben bang! Wat is dat?' },
  { t: 'zoek', vraag: 'Schijn met de zaklamp. Tik op de struik!', doel: 'buisson', onthul: 'herisson' },
  { t: 'puzzel', vraag: 'Het is een egel! Zeg: Ja, hij is schattig!', zin: ['Oui,', "c'est", 'mignon!'], extra: ['froide', 'peur'] },
  { t: 'typ', vraag: 'Tijd om te slapen. Typ: <b>welterusten</b>', antwoord: 'bonne nuit', zeg: 'Bonne nuit!' },
  { t: 'zeg', wie: 'lea', fr: 'Dors bien! 😴', nl: 'Slaap lekker!' },
];
