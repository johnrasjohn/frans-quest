// Tekeningen: figuren, Coco en decors, volledig in SVG (geen afbeeldingen nodig, werkt offline).
// Zachte cartoonstijl met verlopen, glans en warm licht.

// ---------- kleurhulp ----------
function meng(hex, doel, f) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(doel.slice(1), 16);
  const k = s => Math.round(((a >> s) & 255) + ((((b >> s) & 255) - ((a >> s) & 255)) * f));
  return '#' + [16, 8, 0].map(s => k(s).toString(16).padStart(2, '0')).join('');
}
const licht = (h, f) => meng(h, '#ffffff', f);
const donker = (h, f) => meng(h, '#000000', f);
function willekeur(zaad) { let s = zaad; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

// ---------- figuren (voeten op 0,0; ongeveer 340 hoog) ----------
function figuur(id) {
  const p = PERSONEN[id], H = p.haar, i = id;
  const defs = `<defs>
    <radialGradient id="huid-${i}" cx=".45" cy=".38" r=".7"><stop offset="0" stop-color="${licht(p.huid, .16)}"/><stop offset=".7" stop-color="${p.huid}"/><stop offset="1" stop-color="${donker(p.huid, .1)}"/></radialGradient>
    <linearGradient id="haar-${i}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${licht(H, .3)}"/><stop offset=".4" stop-color="${H}"/><stop offset="1" stop-color="${donker(H, .3)}"/></linearGradient>
    <linearGradient id="shirt-${i}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${licht(p.shirt, .2)}"/><stop offset="1" stop-color="${donker(p.shirt, .18)}"/></linearGradient>
    <linearGradient id="broek-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${licht(p.broek, .12)}"/><stop offset="1" stop-color="${donker(p.broek, .2)}"/></linearGradient>
    <radialGradient id="iris-${i}" cx=".5" cy=".72" r=".75"><stop offset="0" stop-color="${licht(p.ogen, .55)}"/><stop offset=".55" stop-color="${p.ogen}"/><stop offset="1" stop-color="${donker(p.ogen, .5)}"/></radialGradient>
    <radialGradient id="blos-${i}"><stop offset="0" stop-color="#ff6f86" stop-opacity=".5"/><stop offset="1" stop-color="#ff6f86" stop-opacity="0"/></radialGradient>
  </defs>`;
  const huid = `url(#huid-${i})`, haar = `url(#haar-${i})`, shirt = `url(#shirt-${i})`, broek = `url(#broek-${i})`;

  // haar achter het hoofd
  const achter = {
    lang: `<circle cx="0" cy="-258" r="80" fill="${haar}"/>
      <path d="M-78,-262 C-100,-200 -96,-150 -90,-118 C-86,-96 -66,-92 -56,-108 C-62,-128 -56,-150 -48,-162 L48,-162 C56,-150 62,-128 56,-108 C66,-92 86,-96 90,-118 C96,-150 100,-200 78,-262Z" fill="${haar}"/>
      <path d="M-84,-180 C-80,-150 -76,-130 -70,-116" stroke="${donker(H, .35)}" stroke-width="3" fill="none" opacity=".5"/><path d="M84,-180 C80,-150 76,-130 70,-116" stroke="${donker(H, .35)}" stroke-width="3" fill="none" opacity=".5"/>`,
    knot: `<circle cx="0" cy="-256" r="78" fill="${haar}"/><circle cx="0" cy="-334" r="34" fill="${haar}"/><path d="M-22,-344 Q0,-356 22,-344" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    kort: `<circle cx="0" cy="-258" r="76" fill="${haar}"/>`,
    krullen: `<circle cx="0" cy="-258" r="80" fill="${haar}"/>`,
  }[p.stijl];

  // pony en lokken voor het gezicht
  let voor = {
    lang: `<path d="M-80,-232 C-88,-322 -30,-342 6,-338 C62,-336 90,-302 80,-232 C74,-264 60,-284 34,-292 C22,-270 -4,-262 -22,-294 C-44,-284 -70,-270 -80,-232Z" fill="${haar}"/>
      <path d="M-80,-238 C-88,-200 -84,-168 -72,-146 C-70,-176 -68,-206 -62,-236Z" fill="${haar}"/><path d="M80,-238 C88,-200 84,-168 72,-146 C70,-176 68,-206 62,-236Z" fill="${haar}"/>`,
    knot: `<path d="M-77,-236 C-84,-324 84,-324 77,-236 C66,-282 30,-300 0,-298 C-30,-300 -66,-282 -77,-236Z" fill="${haar}"/>`,
    kort: `<path d="M-75,-248 C-80,-328 80,-328 75,-248 C66,-290 34,-302 4,-300 C-28,-300 -64,-290 -75,-248Z" fill="${haar}"/><path d="M-10,-316 C10,-338 40,-330 46,-312 C30,-322 10,-320 -10,-316Z" fill="${haar}"/>`,
    krullen: '',
  }[p.stijl];
  if (p.stijl === 'krullen') {
    const r = willekeur(7); let k = '';
    for (let a = 195; a <= 345; a += 15) {
      const rad = a * Math.PI / 180, x = Math.cos(rad) * 70, y = -250 + Math.sin(rad) * 66;
      k += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(20 + r() * 6).toFixed(1)}" fill="${haar}"/>`;
    }
    k += [-40, -14, 12, 38].map(x => `<circle cx="${x}" cy="${-318 + Math.abs(x) * .25}" r="22" fill="${haar}"/>`).join('');
    k += [-30, 0, 28].map(x => `<circle cx="${x}" cy="-322" r="6" fill="#fff" opacity=".18"/>`).join('');
    voor = k;
  }
  const glans = `<path d="M-52,-296 Q-42,-316 -22,-324" stroke="#fff" stroke-opacity=".4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-12,-327 Q0,-329 10,-328" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  const oog = x => `
    <ellipse cx="${x}" cy="-236" rx="17" ry="21" fill="#fff"/>
    <ellipse cx="${x}" cy="-233" rx="14.5" ry="18.5" fill="url(#iris-${i})"/>
    <ellipse cx="${x}" cy="-230" rx="7" ry="9" fill="#1d1220"/>
    <ellipse cx="${x - 5}" cy="-241" rx="5.5" ry="6.5" fill="#fff"/>
    <circle cx="${x + 6}" cy="-224" r="2.6" fill="#fff" opacity=".9"/>
    <path d="M${x - 18},-245 Q${x},-261 ${x + 18},-245" stroke="#2a1716" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${p.wimpers ? `<path d="M${x + (x > 0 ? 16 : -16)},-248 q${x > 0 ? 6 : -6},-1 ${x > 0 ? 8 : -8},-6" stroke="#2a1716" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}`;
  const dicht = x => `<path d="M${x - 17},-234 Q${x},-222 ${x + 17},-234" stroke="#2a1716" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;

  const benen = p.rok
    ? `<rect x="-26" y="-78" width="18" height="70" rx="9" fill="${huid}"/><rect x="8" y="-78" width="18" height="70" rx="9" fill="${huid}"/>
       <rect x="-27" y="-30" width="20" height="22" rx="6" fill="#fff"/><rect x="7" y="-30" width="20" height="22" rx="6" fill="#fff"/>`
    : `<rect x="-28" y="-90" width="22" height="84" rx="10" fill="${broek}"/><rect x="6" y="-90" width="22" height="84" rx="10" fill="${broek}"/>`;
  const onder = p.rok
    ? `<path d="M-50,-104 L50,-104 L64,-62 Q0,-52 -64,-62Z" fill="${broek}"/><path d="M-30,-100 L-38,-60 M0,-100 V-56 M30,-100 L38,-60" stroke="#000" stroke-opacity=".08" stroke-width="3"/>`
    : `<rect x="-42" y="-112" width="84" height="34" rx="12" fill="${broek}"/>`;

  return `${defs}
  <ellipse cx="0" cy="-2" rx="70" ry="12" fill="#3a2410" opacity=".2"/>
  <g class="adem">
    ${benen}
    <path d="M-36,-10 q-4,-14 14,-14 h10 q8,0 8,10 v6Z" fill="${donker(p.schoen, .05)}"/><path d="M36,-10 q4,-14 -14,-14 h-10 q-8,0 -8,10 v6Z" fill="${p.schoen}"/>
    ${onder}
    <path d="M-48,-160 Q-58,-110 -50,-98 L50,-98 Q58,-110 48,-160 Q0,-178 -48,-160Z" fill="${shirt}"/>
    ${p.print === 'hart' ? `<path d="M0,-118 c-14,-10 -16,-24 -6,-27 c4,-1 6,2 6,5 c0,-3 2,-6 6,-5 c10,3 8,17 -6,27Z" fill="#fff" opacity=".85"/>` : ''}
    ${p.print === 'kraag' ? `<path d="M-18,-166 L0,-146 L18,-166" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round"/>` : ''}
    ${p.print === 'streep' ? `<rect x="-52" y="-136" width="104" height="10" fill="#fff" opacity=".7"/><rect x="-52" y="-118" width="104" height="10" fill="#fff" opacity=".7"/>` : ''}
    ${p.print === 'ster' ? `<path d="M0,-150 l7,15 16,2 -12,11 3,16 -14,-8 -14,8 3,-16 -12,-11 16,-2Z" fill="#facc15"/>` : ''}
    ${p.print === 'bliksem' ? `<path d="M6,-152 L-14,-124 L-2,-124 L-8,-104 L14,-134 L2,-134Z" fill="#22d3ee" stroke="#fff" stroke-width="2"/>` : ''}
    ${p.print === 'strik' ? `<path d="M0,-160 l-16,-9 v18Z M0,-160 l16,-9 v18Z" fill="#1f2340"/><circle cx="0" cy="-160" r="4" fill="#1f2340"/><rect x="-6" y="-150" width="12" height="52" fill="#1f2340" opacity=".85"/>` : ''}
    ${p.print === 'smiley' ? `<circle cx="0" cy="-128" r="17" fill="#facc15"/><circle cx="-6" cy="-132" r="2.5" fill="#1f2340"/><circle cx="6" cy="-132" r="2.5" fill="#1f2340"/><path d="M-8,-124 q8,8 16,0" stroke="#1f2340" stroke-width="2.5" fill="none"/>` : ''}
    <g class="arm l"><path d="M-44,-156 Q-66,-130 -64,-100" stroke="${shirt}" stroke-width="24" fill="none" stroke-linecap="round"/><circle cx="-64" cy="-94" r="12" fill="${huid}"/></g>
    <g class="arm r"><path d="M44,-156 Q66,-130 64,-100" stroke="${shirt}" stroke-width="24" fill="none" stroke-linecap="round"/><circle cx="64" cy="-94" r="12" fill="${huid}"/></g>
    <g class="kop">
      <rect x="-11" y="-180" width="22" height="24" rx="6" fill="${donker(p.huid, .08)}"/>
      ${achter}
      <ellipse cx="-72" cy="-238" rx="12" ry="16" fill="${huid}"/><ellipse cx="72" cy="-238" rx="12" ry="16" fill="${huid}"/>
      <ellipse cx="0" cy="-242" rx="72" ry="70" fill="${huid}"/>
      ${voor}${glans}
      <path d="M-42,-274 Q-29,-284 -15,-279 M15,-279 Q29,-284 42,-274" stroke="${donker(H, .15)}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>
      <g class="oog-open">${oog(-28)}${oog(28)}</g>
      <g class="oog-dicht">${dicht(-28)}${dicht(28)}</g>
      ${p.bril ? `<g fill="none" stroke="#3a2a22" stroke-width="4"><circle cx="-28" cy="-235" r="23"/><circle cx="28" cy="-235" r="23"/><path d="M-5,-238 Q0,-242 5,-238"/></g><path d="M-44,-250 l10,-6" stroke="#fff" stroke-width="3" opacity=".6"/>` : ''}
      ${p.extra === 'pet' ? `<path d="M-74,-262 C-78,-344 78,-344 74,-262 Q0,-280 -74,-262Z" fill="${p.petKleur || '#1f2340'}"/><path d="M-74,-264 Q-10,-284 64,-270 Q104,-264 118,-252 Q60,-248 -74,-258Z" fill="${donker(p.petKleur || '#1f2340', .25)}"/><circle cx="0" cy="-318" r="9" fill="#22d3ee"/><path d="M-60,-300 Q0,-318 60,-300" stroke="#fff" stroke-opacity=".25" stroke-width="5" fill="none"/>` : ''}
      ${p.extra === 'koptelefoon' ? `<path d="M-82,-246 C-90,-352 90,-352 82,-246" stroke="#1f2340" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="-98" y="-268" width="28" height="50" rx="12" fill="#f43f9e"/><rect x="70" y="-268" width="28" height="50" rx="12" fill="#f43f9e"/><rect x="-94" y="-260" width="8" height="34" rx="4" fill="#fff" opacity=".35"/>` : ''}
      <ellipse cx="-46" cy="-208" rx="16" ry="10" fill="url(#blos-${i})"/><ellipse cx="46" cy="-208" rx="16" ry="10" fill="url(#blos-${i})"/>
      <path d="M-3,-214 Q0,-210 3,-214" stroke="${donker(p.huid, .3)}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${p.baard ? `<path d="M-60,-232 Q-58,-168 0,-162 Q58,-168 60,-232 Q46,-196 0,-194 Q-46,-196 -60,-232Z" fill="${haar}"/>` : ''}
      <path class="mond-dicht" d="M-12,-200 Q0,-190 12,-200" stroke="#8a3434" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <g class="mond-open"><path d="M-13,-203 Q0,-205 13,-203 Q11,-184 0,-183 Q-11,-184 -13,-203Z" fill="#7a2630"/><path d="M-7,-189 Q0,-185 7,-189 Q0,-192 -7,-189Z" fill="#ff8a95"/><path d="M-10,-202 h20 v4 h-20Z" fill="#fff" opacity=".9"/></g>
    </g>
  </g>`;
}

// ---------- Coco de kat ----------
const COCO_SVG = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs>
  <radialGradient id="c-vacht" cx=".45" cy=".38" r=".7"><stop offset="0" stop-color="#ffcf8f"/><stop offset=".65" stop-color="#f59e42"/><stop offset="1" stop-color="#d0701f"/></radialGradient>
  <radialGradient id="c-iris" cx=".5" cy=".72" r=".75"><stop offset="0" stop-color="#d8ff9a"/><stop offset=".55" stop-color="#5cae3a"/><stop offset="1" stop-color="#2a5e1a"/></radialGradient>
  <linearGradient id="c-baret" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a63c8"/><stop offset="1" stop-color="#1a3580"/></linearGradient>
  <radialGradient id="c-blos"><stop offset="0" stop-color="#ff6f86" stop-opacity=".55"/><stop offset="1" stop-color="#ff6f86" stop-opacity="0"/></radialGradient>
</defs>
  <path d="M18,58 L24,8 L58,34Z" fill="url(#c-vacht)"/><path d="M102,58 L96,8 L62,34Z" fill="url(#c-vacht)"/>
  <path d="M27,46 L29,20 L46,34Z" fill="#ffb3b8"/><path d="M93,46 L91,20 L74,34Z" fill="#ffb3b8"/>
  <ellipse cx="60" cy="70" rx="46" ry="42" fill="url(#c-vacht)"/>
  <path d="M60,30 v12 M46,32 l3,10 M74,32 l-3,10" stroke="#c4661a" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>
  <ellipse cx="60" cy="88" rx="24" ry="16" fill="#fff6ea"/>
  <g class="oog-open">
    <ellipse cx="42" cy="66" rx="11" ry="13" fill="#fff"/><ellipse cx="42" cy="68" rx="9" ry="11" fill="url(#c-iris)"/><ellipse cx="42" cy="69" rx="4" ry="6" fill="#1d1220"/><circle cx="39" cy="63" r="3.6" fill="#fff"/><circle cx="45.5" cy="73" r="1.6" fill="#fff"/>
    <ellipse cx="78" cy="66" rx="11" ry="13" fill="#fff"/><ellipse cx="78" cy="68" rx="9" ry="11" fill="url(#c-iris)"/><ellipse cx="78" cy="69" rx="4" ry="6" fill="#1d1220"/><circle cx="75" cy="63" r="3.6" fill="#fff"/><circle cx="81.5" cy="73" r="1.6" fill="#fff"/>
  </g>
  <g class="oog-dicht" stroke="#2a1716" stroke-width="3" fill="none" stroke-linecap="round"><path d="M32,68 Q42,76 52,68"/><path d="M68,68 Q78,76 88,68"/></g>
  <ellipse cx="30" cy="84" rx="10" ry="6" fill="url(#c-blos)"/><ellipse cx="90" cy="84" rx="10" ry="6" fill="url(#c-blos)"/>
  <path d="M55,80 h10 l-5,6z" fill="#ff7a8a"/>
  <path class="cmond" d="M50,90 q5,6 10,0 q5,6 10,0" stroke="#5a2a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M26,84 h-20 M27,90 l-19,6 M94,84 h20 M93,90 l19,6" stroke="#5a3a2a" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
  <g transform="rotate(-14 62 26)"><ellipse cx="62" cy="28" rx="38" ry="12" fill="url(#c-baret)"/><ellipse cx="54" cy="23" rx="16" ry="3.5" fill="#fff" opacity=".25"/><rect x="60" y="10" width="4" height="8" rx="2" fill="#1a3580"/></g>
</svg>`;

// ---------- gedeelde decor-onderdelen (viewBox 1000 x 560) ----------
const DEFS = `<defs>
  <linearGradient id="g-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#67b2ea"/><stop offset=".5" stop-color="#b9def5"/><stop offset="1" stop-color="#ffe0b6"/></linearGradient>
  <radialGradient id="g-zon"><stop offset="0" stop-color="#fffdf0"/><stop offset=".18" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe6a6" stop-opacity=".35"/><stop offset="1" stop-color="#ffe6a6" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-blad" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#b4e486"/><stop offset=".55" stop-color="#62b04e"/><stop offset="1" stop-color="#357f37"/></radialGradient>
  <radialGradient id="g-blad2" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#94d070"/><stop offset=".6" stop-color="#4c9a42"/><stop offset="1" stop-color="#2c6a30"/></radialGradient>
  <linearGradient id="g-stam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e4428"/><stop offset=".45" stop-color="#9a6a44"/><stop offset="1" stop-color="#5a3620"/></linearGradient>
  <linearGradient id="g-ruit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2fbff"/><stop offset=".45" stop-color="#a9d8f3"/><stop offset="1" stop-color="#6aa6d6"/></linearGradient>
  <linearGradient id="g-warmraam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4c8"/><stop offset="1" stop-color="#ffc86e"/></linearGradient>
  <linearGradient id="g-dak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8775a"/><stop offset="1" stop-color="#a8402c"/></linearGradient>
  <linearGradient id="g-dakgrijs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa6bc"/><stop offset="1" stop-color="#5f6b82"/></linearGradient>
  <linearGradient id="g-deur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8673d"/><stop offset="1" stop-color="#6a3b1f"/></linearGradient>
  <linearGradient id="g-muur1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd7ae"/><stop offset="1" stop-color="#eaa676"/></linearGradient>
  <linearGradient id="g-muur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0d8"/><stop offset="1" stop-color="#f0cf9e"/></linearGradient>
  <linearGradient id="g-muur3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2f2"/><stop offset="1" stop-color="#f4cfd2"/></linearGradient>
  <linearGradient id="g-muur4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4efe2"/><stop offset="1" stop-color="#d9cfb8"/></linearGradient>
  <linearGradient id="g-plein" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2dfb8"/><stop offset="1" stop-color="#d7b886"/></linearGradient>
  <linearGradient id="g-gras" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6d97c"/><stop offset="1" stop-color="#6cb052"/></linearGradient>
  <linearGradient id="g-stoep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#c9bfae"/></linearGradient>
  <linearGradient id="g-weg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7484"/><stop offset="1" stop-color="#4a4e5c"/></linearGradient>
  <linearGradient id="g-hout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a06a"/><stop offset="1" stop-color="#a86e40"/></linearGradient>
  <radialGradient id="g-schaduw"><stop offset="0" stop-color="#3a2410" stop-opacity=".32"/><stop offset="1" stop-color="#3a2410" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-vonk"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff7d6" stop-opacity=".85"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-gloed"><stop offset="0" stop-color="#fff3c0" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <linearGradient id="g-straal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></linearGradient>
  <radialGradient id="g-vignet" cx=".5" cy=".45" r=".78"><stop offset=".62" stop-color="#3a2410" stop-opacity="0"/><stop offset="1" stop-color="#3a2410" stop-opacity=".3"/></radialGradient>
  <radialGradient id="g-goud" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#facc15"/><stop offset="1" stop-color="#ca8a04"/></radialGradient>
  <linearGradient id="g-auto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#c22e36"/></linearGradient>
</defs>`;

const lucht = (zx, zy) => `${DEFS}<rect width="1000" height="700" fill="url(#g-lucht)"/>
  <circle cx="${zx}" cy="${zy}" r="230" fill="url(#g-zon)"/><circle cx="${zx}" cy="${zy}" r="40" fill="#fffdf2"/>`;
const wolk = (x, y, s = 1) => `<g class="wolk" transform="translate(${x} ${y}) scale(${s})"><g>
  <ellipse cx="0" cy="8" rx="78" ry="22" fill="#eaf3fb"/><ellipse cx="-34" cy="0" rx="36" ry="24" fill="#fff"/><ellipse cx="8" cy="-10" rx="40" ry="30" fill="#fff"/><ellipse cx="46" cy="2" rx="32" ry="22" fill="#fff"/>
  <ellipse cx="0" cy="-18" rx="22" ry="8" fill="#fff" opacity=".9"/></g></g>`;
const heuvels = () => `<path d="M0,320 Q120,270 260,305 T560,300 T820,285 T1000,295 V560 H0Z" fill="#bfe0c6" opacity=".85"/>
  <path d="M0,360 Q180,315 400,352 T760,340 T1000,345 V560 H0Z" fill="#a2d1ab"/>`;
function boom(x, y = 430, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="90" ry="14" fill="url(#g-schaduw)"/>
    <path d="M-16,0 C-12,-60 -14,-110 -10,-150 L10,-150 C14,-110 12,-60 16,0Z" fill="url(#g-stam)"/>
    <path d="M-4,-110 L-34,-150 M4,-120 L30,-158" stroke="#7a4c2c" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-50" cy="-150" r="52" fill="url(#g-blad2)"/><circle cx="52" cy="-150" r="50" fill="url(#g-blad2)"/>
    <circle cx="0" cy="-196" r="72" fill="url(#g-blad)"/><circle cx="-42" cy="-170" r="46" fill="url(#g-blad)"/><circle cx="44" cy="-176" r="44" fill="url(#g-blad)"/>
    <circle cx="-22" cy="-226" r="16" fill="#d6f2a8" opacity=".5"/><circle cx="18" cy="-214" r="9" fill="#d6f2a8" opacity=".45"/><circle cx="-56" cy="-184" r="8" fill="#d6f2a8" opacity=".4"/>
  </g>`;
}
const struik = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="10" fill="url(#g-schaduw)"/>
  <circle cx="-34" cy="-22" r="30" fill="url(#g-blad2)"/><circle cx="30" cy="-24" r="32" fill="url(#g-blad2)"/><circle cx="0" cy="-38" r="36" fill="url(#g-blad)"/>
  <circle cx="-20" cy="-40" r="5" fill="#ff8fb1"/><circle cx="14" cy="-50" r="5" fill="#fff"/><circle cx="28" cy="-30" r="5" fill="#ffd36e"/><circle cx="-38" cy="-24" r="5" fill="#ff8fb1"/></g>`;
function raam(x, y, w = 50, h = 50, warm = false) {
  return `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="7" fill="#fffaf2"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#${warm ? 'g-warmraam' : 'g-ruit'})"/>
    <path d="M${x + 4},${y + h * .55} L${x + w * .55},${y + 4} L${x + w * .75},${y + 4} L${x + 4},${y + h * .75}Z" fill="#fff" opacity=".45"/>
    <path d="M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}" stroke="#fffaf2" stroke-width="4"/>`;
}
const bloembak = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="4" fill="#a8673d"/>` +
  Array.from({ length: Math.floor(w / 12) }, (_, k) => `<circle cx="${x + 6 + k * 12}" cy="${y - 2 - (k % 2) * 4}" r="6" fill="${['#ff7a9a', '#ffd36e', '#ff5a6e', '#fff'][k % 4]}"/>`).join('') +
  `<path d="M${x},${y} q${w / 2},-12 ${w},0" stroke="#5aa64a" stroke-width="5" fill="none"/>`;
const bordje = (x, y, w, tekst, kleur = '#1c3d8f') => `<rect x="${x - w / 2 + 3}" y="${y + 4}" width="${w}" height="46" rx="11" fill="#000" opacity=".15"/>
  <rect x="${x - w / 2}" y="${y}" width="${w}" height="46" rx="11" fill="#fffdf6" stroke="${kleur}" stroke-width="4"/>
  <text x="${x}" y="${y + 33}" text-anchor="middle" font-size="28" font-weight="900" fill="${kleur}" font-family="Nunito,Segoe UI,sans-serif" letter-spacing="1">${tekst}</text>`;
const vlag = (x, y) => `<rect x="${x}" y="${y}" width="6" height="${430 - y}" rx="3" fill="#9aa1ad"/><circle cx="${x + 3}" cy="${y - 4}" r="6" fill="#ffd36e"/>
  <g class="vlagdoek"><rect x="${x + 6}" y="${y + 4}" width="24" height="42" fill="#2b59c3"/><rect x="${x + 30}" y="${y + 4}" width="24" height="42" fill="#fff"/><rect x="${x + 54}" y="${y + 4}" width="24" height="42" fill="#e5484d"/>
  <rect x="${x + 6}" y="${y + 4}" width="72" height="42" fill="url(#g-straal)" opacity=".5"/></g>`;

// sfeerlaag: zonnestralen, glinsters en vignet (bovenop alles, niet aantikbaar)
function sfeer(zx, zy, zaad = 1, binnen = false) {
  const r = willekeur(zaad);
  const stralen = binnen ? '' : [[-.35, .9], [-.05, 1.1], [.25, .85]].map(([a, l], k) =>
    `<path class="straal" style="animation-delay:${-k * 2}s" d="M${zx},${zy} L${zx + Math.cos(a) * 1300 * l - 60},${zy + Math.sin(a + 1) * 900 * l} L${zx + Math.cos(a) * 1300 * l + 60},${zy + Math.sin(a + 1) * 900 * l + 70}Z" fill="url(#g-straal)" opacity=".5"/>`).join('');
  const vonken = Array.from({ length: 18 }, () => {
    const x = (r() * 1000).toFixed(0), y = (80 + r() * 440).toFixed(0), rr = (3 + r() * 7).toFixed(1);
    return `<circle class="vonk" cx="${x}" cy="${y}" r="${rr}" fill="url(#g-vonk)" style="--d:${(-r() * 6).toFixed(1)}s;--t:${(4 + r() * 4).toFixed(1)}s"/>`;
  }).join('');
  return `<g class="sfeer" pointer-events="none">${stralen}${vonken}<rect width="1000" height="700" fill="url(#g-vignet)"/></g>`;
}

// ---------- decor: speelplaats ----------
function decorCour() {
  const ramen = [0, 1, 2, 3].map(c => [0, 1].map(r => raam(512 + c * 110, 215 + r * 92, 54, 50) + (r === 1 ? bloembak(504 + c * 110, 272 + 92, 70) : '')).join('')).join('');
  return `${lucht(110, 80)}${wolk(360, 95)}${wolk(800, 60, .8)}${heuvels()}
  <rect x="0" y="425" width="1000" height="280" fill="url(#g-plein)"/>
  <path d="M0,418 H1000 V432 H0Z" fill="url(#g-gras)"/>
  ${boom(120, 436, 1.05)}
  <g class="obj" data-obj="ecole">
    <ellipse cx="715" cy="436" rx="300" ry="20" fill="url(#g-schaduw)"/>
    <rect x="470" y="148" width="490" height="284" fill="url(#g-muur1)"/>
    <rect x="470" y="148" width="490" height="22" fill="#3a2410" opacity=".12"/>
    <path d="M446,156 L715,50 L984,156Z" fill="url(#g-dak)"/>
    <path d="M520,136 L910,136 M580,112 L850,112 M640,88 L790,88" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
    ${ramen}
    <path d="M678,432 V362 a38,38 0 0 1 76,0 V432Z" fill="url(#g-deur)"/><path d="M716,330 V432" stroke="#000" stroke-opacity=".15" stroke-width="3"/>
    <circle cx="706" cy="392" r="4" fill="#ffd36e"/><circle cx="726" cy="392" r="4" fill="#ffd36e"/>
    <rect x="664" y="430" width="104" height="8" rx="3" fill="#d9c8a8"/>
    ${bordje(716, 162, 200, 'ÉCOLE')}
  </g>
  ${vlag(418, 172)}
  <g stroke="#fff" stroke-width="5" fill="none" opacity=".85" stroke-linejoin="round">
    <rect x="196" y="470" width="62" height="42" rx="3"/><rect x="258" y="470" width="62" height="42" rx="3"/><rect x="320" y="452" width="62" height="38" rx="3"/><rect x="320" y="490" width="62" height="38" rx="3"/><rect x="382" y="470" width="62" height="42" rx="3"/>
  </g>
  <g font-family="Nunito,Segoe UI,sans-serif" font-weight="900" font-size="22" fill="#fff" opacity=".9" text-anchor="middle"><text x="227" y="499">1</text><text x="289" y="499">2</text><text x="351" y="479">3</text><text x="351" y="517">4</text><text x="413" y="499">5</text></g>
  ${struik(30, 690, 1.6)}${struik(975, 690, 1.7)}
  ${sfeer(110, 80, 3)}`;
}

// ---------- decor: straat ----------
function decorRue() {
  return `${lucht(930, 70)}${wolk(220, 80, .9)}${wolk(600, 55, .7)}
  <path d="M0,330 h60 v-60 h40 v40 h50 v-80 h50 v100 h80 v-50 h60 v50 h120 v-70 h40 v70 h120 v-40 h70 v40 h110 v-60 h60 v60 h140 V430 H0Z" fill="#cfe1ef" opacity=".85"/>
  ${boom(488, 432, .62)}
  <g class="obj" data-obj="maison">
    <ellipse cx="130" cy="432" rx="120" ry="12" fill="url(#g-schaduw)"/>
    <rect x="40" y="255" width="180" height="177" fill="url(#g-muur2)"/><path d="M20,264 L130,168 L240,264Z" fill="url(#g-dak)"/>
    <rect x="172" y="186" width="26" height="52" fill="#9a4a3a"/><rect x="168" y="180" width="34" height="10" rx="3" fill="#7a3a2c"/>
    ${raam(60, 286, 42, 42, true)}${raam(158, 286, 42, 42, true)}${bloembak(55, 334, 52)}${bloembak(153, 334, 52)}
    <path d="M108,432 V372 a23,23 0 0 1 46,0 V432Z" fill="url(#g-deur)"/><circle cx="144" cy="404" r="4" fill="#ffd36e"/>
  </g>
  <g class="obj" data-obj="ecole">
    <ellipse cx="367" cy="432" rx="120" ry="12" fill="url(#g-schaduw)"/>
    <rect x="262" y="214" width="210" height="218" fill="url(#g-muur1)"/><rect x="250" y="198" width="234" height="22" rx="4" fill="url(#g-dak)"/>
    ${bordje(367, 232, 152, 'ÉCOLE')}${raam(282, 298, 48, 44)}${raam(404, 298, 48, 44)}
    <path d="M340,432 V378 a27,27 0 0 1 54,0 V432Z" fill="url(#g-deur)"/>
  </g>
  <g class="obj" data-obj="magasin">
    <ellipse cx="610" cy="432" rx="125" ry="12" fill="url(#g-schaduw)"/>
    <rect x="500" y="238" width="220" height="194" fill="url(#g-muur3)"/>
    ${bordje(610, 248, 176, 'MAGASIN', '#b0282d')}
    ${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${500 + k * 36.7},300 h36.7 v30 a18.35,13 0 0 1 -36.7,0Z" fill="${k % 2 ? '#fff6f0' : '#e5484d'}"/>`).join('')}
    <rect x="500" y="300" width="220" height="10" fill="#000" opacity=".08"/>
    <rect x="514" y="352" width="112" height="80" rx="4" fill="url(#g-warmraam)"/><rect x="514" y="352" width="112" height="80" rx="4" fill="none" stroke="#fffaf2" stroke-width="5"/>
    <circle cx="538" cy="414" r="12" fill="#ff8a3d"/><circle cx="564" cy="416" r="12" fill="#e5484d"/><circle cx="590" cy="414" r="12" fill="#ffd54a"/><circle cx="551" cy="396" r="12" fill="#5cb85c"/><circle cx="578" cy="396" r="12" fill="#ff8a3d"/><circle cx="610" cy="410" r="11" fill="#a3d977"/>
    <path d="M640,432 V378 a24,24 0 0 1 48,0 V432Z" fill="url(#g-deur)"/>
  </g>
  <g class="obj" data-obj="gare">
    <ellipse cx="862" cy="432" rx="135" ry="12" fill="url(#g-schaduw)"/>
    <rect x="745" y="206" width="235" height="226" fill="url(#g-muur4)"/><path d="M732,212 L862,148 L992,212Z" fill="url(#g-dakgrijs)"/>
    <circle cx="862" cy="190" r="23" fill="#fffdf6" stroke="#3a3f55" stroke-width="4"/><path d="M862,190 v-14 M862,190 h11" stroke="#3a3f55" stroke-width="4" stroke-linecap="round"/>
    ${bordje(862, 224, 124, 'GARE', '#2f3350')}
    ${[0, 1, 2].map(k => `<path d="M${765 + k * 72},432 v-66 a26,26 0 0 1 52,0 v66Z" fill="url(#g-ruit)"/><path d="M${765 + k * 72},432 v-66 a26,26 0 0 1 52,0 v66" fill="none" stroke="#fffaf2" stroke-width="5"/>`).join('')}
  </g>
  <rect x="0" y="430" width="1000" height="46" fill="url(#g-stoep)"/><rect x="0" y="474" width="1000" height="6" fill="#b3a891"/>
  <rect x="0" y="480" width="1000" height="130" fill="url(#g-weg)"/><rect x="0" y="604" width="1000" height="8" fill="#b3a891"/><rect x="0" y="610" width="1000" height="100" fill="url(#g-stoep)"/>
  <path d="M0,522 H1000" stroke="#fffaf0" stroke-width="6" stroke-dasharray="42 30" opacity=".85"/>
  <rect x="486" y="300" width="7" height="140" rx="3" fill="#4b5060"/><circle cx="489" cy="296" r="13" fill="#ffe7a0"/><circle class="gloei" cx="489" cy="296" r="40" fill="url(#g-gloed)"/>
  ${struik(990, 478, .8)}
  ${sfeer(930, 70, 5)}`;
}

// ---------- decor: huis van binnen ----------
function decorHuis() {
  const planken = (x, w) => Array.from({ length: Math.floor(w / 46) }, (_, k) => `<path d="M${x + 20 + k * 46},440 v38" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`).join('');
  return `${lucht(880, 60)}${wolk(150, 60, .7)}
  <rect x="0" y="478" width="1000" height="230" fill="url(#g-gras)"/>${struik(120, 690, 1.3)}${struik(880, 690, 1.4)}
  <path d="M6,162 L500,24 L994,162Z" fill="url(#g-dak)"/>
  <path d="M120,130 L880,130 M250,95 L750,95 M380,60 L620,60" stroke="#000" stroke-opacity=".08" stroke-width="3"/>
  <rect x="34" y="150" width="932" height="336" rx="4" fill="#cdb894"/>
  <g class="obj" data-obj="sejour">
    <rect x="46" y="160" width="312" height="318" fill="url(#g-muur2)"/>
    <rect x="46" y="440" width="312" height="38" fill="url(#g-hout)"/>${planken(46, 312)}
    ${raam(70, 200, 86, 78)}
    <path d="M62,196 q14,50 0,92 h12 q8,-46 0,-92Z" fill="#f2a7b8"/><path d="M164,196 q-14,50 0,92 h-12 q-8,-46 0,-92Z" fill="#f2a7b8"/>
    <rect x="222" y="210" width="84" height="62" rx="4" fill="#fffaf2" stroke="#c8553d" stroke-width="6"/><path d="M230,264 l24,-28 l16,16 l12,-10 l16,22Z" fill="#7cc46a"/><circle cx="284" cy="228" r="7" fill="#ffd36e"/>
    <ellipse cx="200" cy="462" rx="140" ry="15" fill="#e5484d" opacity=".45"/>
    <rect x="78" y="334" width="204" height="62" rx="24" fill="#2b4fa8"/><rect x="78" y="374" width="204" height="58" rx="18" fill="#3a67c8"/>
    <rect x="96" y="350" width="50" height="40" rx="12" fill="#ffd36e" transform="rotate(-8 121 370)"/><rect x="214" y="350" width="50" height="40" rx="12" fill="#f2a7b8" transform="rotate(8 239 370)"/>
    <rect x="64" y="360" width="34" height="72" rx="15" fill="#22408a"/><rect x="262" y="360" width="34" height="72" rx="15" fill="#22408a"/>
    <rect x="322" y="300" width="5" height="140" fill="#4b5060"/><path d="M302,300 h45 l-10,-40 h-25Z" fill="#ffd36e"/><circle class="gloei" cx="324" cy="300" r="60" fill="url(#g-gloed)"/>
    <rect x="296" y="404" width="34" height="36" rx="6" fill="#c8553d"/><circle cx="313" cy="392" r="20" fill="url(#g-blad)"/><circle cx="300" cy="378" r="14" fill="url(#g-blad2)"/>
  </g>
  <g class="obj" data-obj="bureau">
    <rect x="366" y="160" width="266" height="318" fill="#e8f1fb"/>
    <rect x="366" y="440" width="266" height="38" fill="#b9c6d8"/>
    <rect x="378" y="232" width="70" height="164" rx="4" fill="url(#g-hout)"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${384 + c * 15}" y="${240 + r * 52}" width="12" height="40" rx="2" fill="${['#e5484d', '#2b59c3', '#ffd54a', '#23a065'][(r + c) % 4]}"/>`).join('') + `<rect x="378" y="${282 + r * 52}" width="70" height="6" fill="#8a5a35"/>`).join('')}
    <rect x="466" y="370" width="156" height="14" rx="3" fill="url(#g-hout)"/><rect x="478" y="384" width="10" height="56" fill="#8a5a35"/><rect x="600" y="384" width="10" height="56" fill="#8a5a35"/>
    <rect x="502" y="298" width="88" height="62" rx="6" fill="#2a2f45"/><rect x="509" y="305" width="74" height="46" rx="3" fill="#7cc4ff"/><path d="M512,348 l30,-40 h20 l-30,40Z" fill="#fff" opacity=".25"/><rect x="539" y="360" width="14" height="12" fill="#2a2f45"/>
    <path d="M598,370 l6,-40 l18,-8" stroke="#4b5060" stroke-width="4" fill="none"/><path d="M612,318 l22,4 l-8,14Z" fill="#ffd36e"/><circle class="gloei" cx="620" cy="336" r="44" fill="url(#g-gloed)"/>
  </g>
  <g class="obj" data-obj="garage">
    <rect x="640" y="160" width="314" height="318" fill="#ecebe8"/>
    <rect x="640" y="440" width="314" height="38" fill="#a3a8ae"/><ellipse cx="760" cy="462" rx="40" ry="6" fill="#000" opacity=".12"/>
    <rect x="660" y="190" width="146" height="84" rx="4" fill="#d6b384"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${672 + k * 24}" cy="202" r="2.5" fill="#8a6a44"/>`).join('')}
    <path d="M680,212 v42 M704,212 l-8,42 M730,212 v46 M758,212 v38 M784,212 l6,40" stroke="#4b5060" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="760" cy="444" rx="110" ry="10" fill="#000" opacity=".15"/>
    <path d="M660,440 v-48 q10,-42 62,-44 l40,-30 h72 l30,40 q32,4 34,34 v48Z" fill="url(#g-auto)"/>
    <path d="M770,326 h62 l22,30 h-84Z" fill="url(#g-ruit)"/><path d="M680,380 h170" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>
    <circle cx="862" cy="398" r="8" fill="#fff3c0"/>
    <circle cx="706" cy="442" r="25" fill="#22263a"/><circle cx="706" cy="442" r="10" fill="#c9cdd6"/><circle cx="838" cy="442" r="25" fill="#22263a"/><circle cx="838" cy="442" r="10" fill="#c9cdd6"/>
  </g>
  <rect x="358" y="150" width="8" height="336" fill="#cdb894"/><rect x="632" y="150" width="8" height="336" fill="#cdb894"/>
  ${[200, 500, 796].map(x => `<path d="M${x},160 v26" stroke="#4b5060" stroke-width="3"/><path d="M${x - 18},200 q18,-24 36,0Z" fill="#fffaf0"/><circle class="gloei" cx="${x}" cy="206" r="46" fill="url(#g-gloed)"/>`).join('')}
  ${sfeer(880, 60, 9, true)}`;
}
