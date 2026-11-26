/* Arte de Cruciverbum Enchanté: mascota, escenas ilustradas por salón e imágenes de pista.
   Todo se dibuja con SVG/emoji: no pesa nada y funciona sin internet. */
(function (root) {
  'use strict';
  let uid = 0;
  const u = () => 'a' + (++uid);
  const rnd = seed => { let a = seed; return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; }; };

  /* ---------------- mascota: el Libro Vivo ---------------- */
  function mascot(mood, px) {
    mood = mood || 'idle'; px = px || 96;
    const M = {
      idle: '<path d="M42 64 Q50 71 58 64" fill="none" stroke="#7d2f3a" stroke-width="2.4" stroke-linecap="round"/>',
      happy: '<path d="M40 61 Q50 79 60 61 Z" fill="#7d2f3a"/><path d="M45 69 Q50 73 55 69 Q50 66 45 69Z" fill="#F4A3A8"/>',
      cheer: '<path d="M38 60 Q50 82 62 60 Z" fill="#7d2f3a"/><path d="M44 69 Q50 75 56 69 Q50 65 44 69Z" fill="#F4A3A8"/>',
      wow: '<ellipse cx="50" cy="67" rx="4.5" ry="5.5" fill="#7d2f3a"/>',
      sad: '<path d="M42 70 Q50 62 58 70" fill="none" stroke="#7d2f3a" stroke-width="2.4" stroke-linecap="round"/>',
      wink: '<path d="M41 63 Q50 72 59 63" fill="none" stroke="#7d2f3a" stroke-width="2.4" stroke-linecap="round"/>'
    };
    const eye = (cx, arc) => arc
      ? `<path d="M${cx - 6} 52 Q${cx} 44 ${cx + 6} 52" fill="none" stroke="#3E2A20" stroke-width="3" stroke-linecap="round"/>`
      : `<ellipse cx="${cx}" cy="50" rx="4.2" ry="5.4" fill="#3E2A20"/><circle cx="${cx + 1.4}" cy="47.8" r="1.5" fill="#fff"/>`;
    const arcs = mood === 'cheer';
    const right = mood === 'wink' ? '<path d="M55 51 Q61 46 67 51" fill="none" stroke="#3E2A20" stroke-width="3" stroke-linecap="round"/>' : eye(61, arcs);
    const brows = mood === 'sad' ? '<path d="M32 45 L44 41 M68 45 L56 41" stroke="#3E2A20" stroke-width="2" stroke-linecap="round"/>' : '';
    return `<svg class="mas m-${mood}" viewBox="0 0 100 112" width="${px}" height="${Math.round(px * 1.12)}" aria-hidden="true"><g class="mb">
      <ellipse cx="36" cy="105" rx="10" ry="5" fill="#5A3F31"/><ellipse cx="64" cy="105" rx="10" ry="5" fill="#5A3F31"/>
      <ellipse class="arm al" cx="13" cy="66" rx="7" ry="11" fill="#B04A56" stroke="#7d2f3a" stroke-width="1.6"/>
      <ellipse class="arm ar" cx="87" cy="66" rx="7" ry="11" fill="#B04A56" stroke="#7d2f3a" stroke-width="1.6"/>
      <rect x="17" y="24" width="66" height="78" rx="9" fill="#B04A56" stroke="#7d2f3a" stroke-width="2"/>
      <rect x="17" y="24" width="11" height="78" rx="6" fill="#8f3643"/>
      <path d="M26 102 h54 v4 h-54z" fill="#FAF5EC" stroke="#C9A04A" stroke-width="1.2"/>
      <rect x="21" y="29" width="58" height="68" rx="6" fill="none" stroke="#E7C97A" stroke-width="1.4" stroke-dasharray="3 3"/>
      <ellipse cx="50" cy="58" rx="27" ry="31" fill="#FAF5EC" stroke="#C9A227" stroke-width="2.6"/>
      <g class="eyes">${eye(39, arcs)}${right}</g>${brows}
      <circle cx="32" cy="60" r="3.6" fill="#F4A3A8" opacity=".75"/><circle cx="68" cy="60" r="3.6" fill="#F4A3A8" opacity=".75"/>
      ${M[mood] || M.idle}
      <ellipse cx="37" cy="22" rx="10" ry="6.5" transform="rotate(-18 37 22)" fill="#F4CBCC" stroke="#C48A90" stroke-width="1.4"/>
      <ellipse cx="63" cy="22" rx="10" ry="6.5" transform="rotate(18 63 22)" fill="#F4CBCC" stroke="#C48A90" stroke-width="1.4"/>
      <circle cx="50" cy="23" r="4.6" fill="#C9A227" stroke="#9A782C" stroke-width="1"/></g></svg>`;
  }

  /* ---------------- escenas ilustradas (400×150) ---------------- */
  const head = (id, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="400" height="150" fill="url(#${id})"/>`;
  const wrap = body => `<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
  const flame = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path class="fl" d="M0 0 Q-4 -7 0 -15 Q4 -7 0 0Z" fill="#FFD27A"/><path class="fl" d="M0 0 Q-2 -4 0 -8 Q2 -4 0 0Z" fill="#FFF3C4"/></g>`;
  const spark = (x, y, s, d) => `<path class="tw" style="animation-delay:${d || 0}s" transform="translate(${x} ${y}) scale(${s})" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z" fill="#FBEBC0"/>`;
  function books(x0, x1, ybase, seed, pal) {
    const r = rnd(seed); let x = x0, s = '';
    pal = pal || ['#B04A56', '#5A7A9A', '#9BA97C', '#C9A227', '#8f3643', '#7a6a9a', '#C48A90'];
    while (x < x1 - 6) { const w = 7 + r() * 8, h = 28 + r() * 26; s += `<rect x="${x.toFixed(1)}" y="${(ybase - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${pal[Math.floor(r() * pal.length)]}"/><rect x="${x.toFixed(1)}" y="${(ybase - h + 5).toFixed(1)}" width="${w.toFixed(1)}" height="2" fill="#F0DA9C" opacity=".7"/>`; x += w + 1; }
    return s + `<rect x="${x0 - 4}" y="${ybase}" width="${x1 - x0 + 8}" height="6" fill="#6b4630"/>`;
  }
  const starfield = (n, seed, maxy) => { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle class="tw" style="animation-delay:${(r() * 3).toFixed(1)}s" cx="${(r() * 400).toFixed(0)}" cy="${(r() * maxy).toFixed(0)}" r="${(0.6 + r() * 1.3).toFixed(1)}" fill="#FFF6D8"/>`; return s; };

  const SCENES = {
    lectura() { const g = u(); return wrap(head(g, ['#F9E9CD', '#E6CC9B']) + books(0, 140, 110, 3) + books(260, 400, 110, 9) +
      `<path d="M150 122 Q175 108 200 119 L200 142 Q175 131 150 144Z" fill="#FAF5EC" stroke="#C9A04A" stroke-width="1.5"/><path d="M250 122 Q225 108 200 119 L200 142 Q225 131 250 144Z" fill="#F3EADB" stroke="#C9A04A" stroke-width="1.5"/>` +
      `<path d="M158 126 Q175 117 192 124 M158 132 Q175 123 192 130 M208 124 Q225 117 242 126 M208 130 Q225 123 242 132" stroke="#C9A04A" stroke-width="1" fill="none" opacity=".7"/>` +
      spark(200, 92, 1.6) + spark(165, 78, 1, .8) + spark(238, 82, 1.2, 1.5) + spark(215, 62, .8, 2.1) +
      `<rect x="0" y="140" width="400" height="10" fill="#8f3643" opacity=".85"/>`); },
    biblio() { const g = u(); return wrap(head(g, ['#6b4a38', '#3E2A20']) + books(0, 120, 118, 21, ['#8f3643', '#5A7A9A', '#7a6a9a', '#C9A227', '#4f6a4a']) + books(290, 400, 118, 5, ['#8f3643', '#5A7A9A', '#7a6a9a', '#C9A227', '#4f6a4a']) +
      `<path d="M140 130 V60 Q140 26 170 26 Q200 26 200 60 V130Z" fill="#1d2a4a" stroke="#C9A04A" stroke-width="3"/><circle cx="176" cy="54" r="11" fill="#FBEBC0"/><circle cx="182" cy="50" r="10" fill="#1d2a4a"/>` +
      `<path d="M170 26 V130 M140 78 H200" stroke="#C9A04A" stroke-width="1.6" opacity=".8"/>` + starfield(8, 7, 60).replace(/cx="(\d+)"/g, (m, x) => `cx="${140 + (x % 60)}"`) +
      `<rect x="248" y="86" width="5" height="44" fill="#C9A227"/><path d="M226 92 Q226 106 250 106 Q274 106 274 92" fill="none" stroke="#C9A227" stroke-width="3"/><rect x="236" y="128" width="28" height="5" rx="2" fill="#C9A227"/>` +
      flame(227, 90, 1.1) + flame(250, 84, 1.3) + flame(273, 90, 1.1) + `<circle cx="250" cy="76" r="22" fill="#FFD27A" opacity=".13"/>` +
      `<rect y="134" width="400" height="16" fill="#2a1c15"/><rect x="120" y="138" width="160" height="8" fill="#8f3643"/>`); },
    magia() { const g = u(), m = u(); return wrap(head(g, ['#241a45', '#5b3f8c', '#b97fb3']) + starfield(46, 11, 100) +
      `<mask id="${m}"><rect width="400" height="150" fill="#fff"/><circle cx="342" cy="32" r="15" fill="#000"/></mask><circle cx="334" cy="36" r="18" fill="#FBEBC0" mask="url(#${m})"/>` +
      `<path d="M0 150 V118 Q60 96 120 116 T250 112 T400 108 V150Z" fill="#2a1f4d"/><path d="M0 150 V134 Q80 120 160 134 T400 128 V150Z" fill="#1c1438"/>` +
      `<line x1="96" y1="128" x2="176" y2="62" stroke="#C9A04A" stroke-width="5" stroke-linecap="round"/><circle cx="180" cy="58" r="16" fill="#FBEBC0" opacity=".25"/>` + spark(180, 58, 2.4) + spark(150, 40, 1.2, .5) + spark(214, 74, 1.5, 1.2) + spark(125, 78, 1, 1.9) + spark(205, 38, .9, 2.4) +
      `<g transform="translate(270 66) rotate(-12)"><rect width="34" height="24" rx="3" fill="#B04A56" stroke="#F0DA9C"/><rect x="4" width="26" height="24" fill="#FAF5EC" opacity=".9"/></g><g transform="translate(60 52) rotate(14)"><rect width="28" height="20" rx="3" fill="#5A7A9A" stroke="#F0DA9C"/></g>`); },
    versalles() { const g = u(); let win = ''; for (let i = 0; i < 5; i++) win += `<rect x="${134 + i * 28}" y="86" width="12" height="22" rx="6" fill="#BFD3E2" stroke="#C9A04A"/>`;
      return wrap(head(g, ['#F9D2D4', '#FBEBC0']) + `<rect x="52" y="92" width="80" height="40" fill="#F3EADB" stroke="#C9A04A"/><rect x="268" y="92" width="80" height="40" fill="#F3EADB" stroke="#C9A04A"/>` +
        `<rect x="120" y="76" width="160" height="56" fill="#FAF5EC" stroke="#C9A04A" stroke-width="2"/><path d="M120 76 L200 46 L280 76Z" fill="#E8C86B" stroke="#9A782C"/><circle cx="200" cy="68" r="6" fill="#C9A227"/>` + win +
        `<path d="M186 132 V118 a14 14 0 0 1 28 0 V132Z" fill="#8f6a2a"/><path d="M200 46 V30" stroke="#C9A227" stroke-width="2"/><path d="M200 30 l7 3 -7 3z" fill="#B04A56"/>` +
        `<rect y="132" width="400" height="18" fill="#9BA97C"/><circle cx="30" cy="132" r="14" fill="#7a8c5a"/><circle cx="372" cy="132" r="14" fill="#7a8c5a"/>` +
        `<ellipse cx="200" cy="141" rx="30" ry="6" fill="#BFD3E2" stroke="#C9A04A"/><path d="M200 141 V126 M200 128 Q188 122 184 138 M200 128 Q212 122 216 138" stroke="#fff" stroke-width="1.8" fill="none" opacity=".9"/>` + spark(80, 40, 1.2) + spark(330, 52, 1, 1)); },
    autores() { const g = u(); return wrap(head(g, ['#F6ECD9', '#E2CFA9']) + `<g stroke="#C9A04A" opacity=".35">${[30, 50, 70, 90, 110, 130].map(y => `<line x1="0" x2="400" y1="${y}" y2="${y}"/>`).join('')}</g>` +
      `<g transform="translate(40 80)"><rect width="70" height="14" rx="2" fill="#8f3643"/><rect y="14" width="76" height="14" rx="2" fill="#5A7A9A"/><rect y="28" width="68" height="14" rx="2" fill="#4f6a4a"/><g fill="#F0DA9C"><rect x="6" y="5" width="58" height="2"/><rect x="6" y="19" width="64" height="2"/><rect x="6" y="33" width="56" height="2"/></g></g>` +
      `<path d="M300 126 C250 112 226 72 236 24 C276 44 302 86 300 126Z" fill="#FAF5EC" stroke="#C9A04A" stroke-width="1.8"/><path d="M299 126 C282 96 262 62 238 28" stroke="#9A782C" stroke-width="2" fill="none"/>` +
      `<path d="M262 50 L282 60 M256 66 L278 76 M252 84 L274 92" stroke="#C9A04A" stroke-width="1" opacity=".7"/>` +
      `<rect x="318" y="106" width="30" height="26" rx="5" fill="#3E2A20"/><rect x="326" y="98" width="14" height="10" fill="#5A3F31"/>` + spark(220, 40, 1.4) + spark(190, 90, 1, 1) + spark(360, 70, 1.2, 1.7)); },
    coliseo() { const g = u(); let a1 = '', a2 = '';
      for (let i = 0; i < 9; i++) { const x = 84 + i * 26; a1 += `<path d="M${x} 100 v-14 a8 8 0 0 1 16 0 v14z" fill="#8a6a3c"/>`; a2 += `<path d="M${x} 126 v-16 a8 8 0 0 1 16 0 v16z" fill="#8a6a3c"/>`; }
      return wrap(head(g, ['#BFD3E2', '#F3EADB']) + `<circle cx="338" cy="34" r="22" fill="#FBEBC0" opacity=".85"/><circle cx="338" cy="34" r="13" fill="#FFF6D8"/>` +
        `<ellipse cx="90" cy="30" rx="26" ry="8" fill="#fff" opacity=".8"/><ellipse cx="116" cy="26" rx="18" ry="7" fill="#fff" opacity=".8"/>` +
        `<rect x="70" y="70" width="260" height="62" fill="#D9B98A" stroke="#a98750"/><rect x="70" y="70" width="260" height="8" fill="#c9a874"/>` + a1 + a2 +
        `<rect y="132" width="400" height="18" fill="#CDB68A"/><path d="M30 132 V104 M30 104 l-10 22 h20z" stroke="none" fill="#5d7a4a"/><circle cx="30" cy="100" r="13" fill="#5d7a4a"/><rect x="28" y="108" width="4" height="26" fill="#6b4630"/>`); },
    domus() { const g = u(); let col = ''; [92, 150, 238, 296].forEach(x => { col += `<rect x="${x}" y="52" width="14" height="78" fill="#F3EADB" stroke="#C9A04A"/><rect x="${x - 3}" y="46" width="20" height="8" fill="#FAF5EC" stroke="#C9A04A"/><rect x="${x - 3}" y="128" width="20" height="6" fill="#FAF5EC" stroke="#C9A04A"/>`; });
      return wrap(head(g, ['#EBB892', '#C9835F']) + `<path d="M70 54 L330 54 L300 24 L100 24Z" fill="#B04A56" stroke="#7d2f3a"/><path d="M100 24 V54 M140 24 V54 M180 24 V54 M220 24 V54 M260 24 V54 M300 24 V54" stroke="#8f3643" opacity=".7"/>` + col +
        `<rect x="168" y="106" width="64" height="22" rx="3" fill="#87A8C6" stroke="#C9A04A" stroke-width="2"/><path d="M178 116 q8 -4 16 0 t16 0 t16 0" stroke="#fff" fill="none" opacity=".7"/>` +
        `<rect y="130" width="400" height="20" fill="#a76a48"/><g fill="#d8a47e">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 20}" y="${i % 2 ? 130 : 140}" width="10" height="10"/>`).join('')}</g>` +
        `<path d="M340 100 q-14 4 -12 20 q2 12 12 12 q10 0 12 -12 q2 -16 -12 -20z" fill="#8f3643" stroke="#F0DA9C"/><rect x="336" y="92" width="8" height="10" fill="#8f3643"/>`); },
    mito() { const g = u(); let col = ''; for (let i = 0; i < 6; i++) col += `<rect x="${118 + i * 32}" y="76" width="12" height="50" fill="#F6EEDD" stroke="#C9A04A"/>`;
      return wrap(head(g, ['#2c3157', '#5d6aa0', '#B9C6E4']) + `<ellipse cx="60" cy="34" rx="44" ry="14" fill="#8e98c4" opacity=".7"/><ellipse cx="350" cy="52" rx="50" ry="14" fill="#8e98c4" opacity=".6"/><ellipse cx="320" cy="30" rx="38" ry="12" fill="#6f7bb0"/>` +
        `<path d="M110 76 L200 38 L290 76Z" fill="#F6EEDD" stroke="#C9A04A" stroke-width="2"/><circle cx="200" cy="62" r="7" fill="#C9A227"/><rect x="108" y="76" width="184" height="6" fill="#E8D9B5" stroke="#C9A04A"/>` + col +
        `<rect x="100" y="126" width="200" height="6" fill="#E8D9B5"/><rect x="90" y="132" width="220" height="8" fill="#D9C79C"/><rect x="80" y="140" width="240" height="10" fill="#C9B586"/>` +
        `<path class="tw" d="M338 36 L322 62 L334 62 L318 92 L350 54 L338 54 L350 36Z" fill="#FFE27A" stroke="#C9A227"/>`); },
    natura() { const g = u(); let tr = ''; [20, 60, 330, 370].forEach((x, i) => { tr += `<path d="M${x} 128 l12 -30 l12 30z" transform="translate(-12 0)" fill="${i % 2 ? '#5d7a4a' : '#6e8a58'}"/><path d="M${x} 112 l10 -26 l10 26z" transform="translate(-10 0)" fill="${i % 2 ? '#6e8a58' : '#5d7a4a'}"/>`; });
      return wrap(head(g, ['#BFD3E2', '#F3EADB']) + `<circle cx="64" cy="36" r="18" fill="#FBEBC0"/>` + `<path d="M60 110 L140 40 L190 90 L250 30 L340 110Z" fill="#8aa0b8"/><path d="M140 40 l-14 14 l10 -3 l8 8 l8 -8z M250 30 l-16 16 l10 -3 l8 8 l8 -8z" fill="#fff"/>` +
        `<path d="M0 150 V112 Q70 90 150 114 T300 108 T400 112 V150Z" fill="#9BA97C"/><path d="M0 150 V130 Q100 116 200 132 T400 126 V150Z" fill="#7a8c5a"/>` + tr +
        `<path d="M282 52 q16 -14 32 0 q16 -14 32 0 q-16 5 -32 12 q-16 -7 -32 -12z" fill="#3E2A20"/>`); },
    estadio() { const g = u(); let gr = ''; for (let i = 0; i < 8; i++) gr += `<rect x="${i * 50}" y="104" width="25" height="46" fill="#5d9a52" opacity=".5"/>`;
      return wrap(head(g, ['#9FD0F2', '#E8F5FF']) + `<circle cx="340" cy="30" r="16" fill="#FFE9A8"/><ellipse cx="80" cy="34" rx="30" ry="9" fill="#fff" opacity=".85"/><ellipse cx="110" cy="30" rx="20" ry="8" fill="#fff" opacity=".85"/>` +
        `<path d="M0 104 Q200 56 400 104 V112 H0Z" fill="#B9B9C9"/><path d="M0 104 Q200 62 400 104" fill="none" stroke="#8a8aa0" stroke-width="2"/>` +
        `<g fill="#E8C86B">${Array.from({ length: 14 }, (_, i) => `<circle cx="${20 + i * 28}" cy="${96 - Math.sin(i / 13 * Math.PI) * 26}" r="3"/>`).join('')}</g>` +
        `<rect y="104" width="400" height="46" fill="#6aae5e"/>` + gr + `<g fill="none" stroke="#fff" stroke-width="2" opacity=".9"><rect x="30" y="112" width="340" height="32"/><line x1="200" y1="112" x2="200" y2="144"/><circle cx="200" cy="128" r="9"/></g>` +
        `<circle cx="132" cy="132" r="9" fill="#fff" stroke="#3E2A20" stroke-width="1.5"/><path d="M132 126 l4 3 -1.5 5 h-5 l-1.5 -5z" fill="#3E2A20"/>`); },
    sabiduria() { const g = u(); return wrap(head(g, ['#F8DDA8', '#E4A0A8', '#7a5a7a']) + `<circle cx="300" cy="62" r="30" fill="#FFF0C0" opacity=".85"/>` +
      [40, 74, 326, 360].map(x => `<rect x="${x - 7}" y="44" width="14" height="92" fill="#6b4a58" opacity=".8"/><rect x="${x - 11}" y="38" width="22" height="8" fill="#6b4a58" opacity=".8"/>`).join('') +
      `<path d="M0 150 V128 Q100 118 200 130 T400 126 V150Z" fill="#4a3548"/>` +
      `<path d="M120 112 H280" stroke="#5A3F31" stroke-width="6" stroke-linecap="round"/><ellipse cx="200" cy="92" rx="22" ry="26" fill="#8a6a4a" stroke="#5A3F31" stroke-width="2"/><ellipse cx="200" cy="98" rx="13" ry="16" fill="#E8D2A8"/>` +
      `<path d="M182 70 l6 12 h-12z M218 70 l-6 12 h12z" fill="#8a6a4a"/><circle cx="190" cy="84" r="8" fill="#FBEBC0" stroke="#5A3F31" stroke-width="1.6"/><circle cx="210" cy="84" r="8" fill="#FBEBC0" stroke="#5A3F31" stroke-width="1.6"/><circle cx="190" cy="85" r="3.4" fill="#3E2A20"/><circle cx="210" cy="85" r="3.4" fill="#3E2A20"/><path d="M196 90 L200 97 L204 90Z" fill="#C9A227"/>` +
      `<g transform="translate(64 96) rotate(-10)"><rect width="46" height="22" rx="11" fill="#FAF5EC" stroke="#C9A04A" stroke-width="1.6"/><rect x="-3" y="-2" width="8" height="26" rx="4" fill="#E6CC9B" stroke="#C9A04A"/><path d="M12 8 h26 M12 14 h20" stroke="#8f6a4a" stroke-width="1.4"/></g>` + spark(150, 50, 1.2) + spark(260, 40, 1, 1.2)); }
  };
  const SCENE_OF = { es1: 'lectura', es2: 'biblio', es3: 'magia', es4: 'versalles', es5: 'autores', la1: 'coliseo', la2: 'domus', la3: 'mito', la4: 'natura', la5: 'sabiduria', cg1: 'natura', cg2: 'magia', cg3: 'coliseo', cg4: 'versalles', cg5: 'estadio' };
  // colores de fondo de la pantalla de juego según el salón
  const THEME = {
    es1: ['#F7EEDF', '#E8DAC3'], es2: ['#EBDDC1', '#CDB38A'], es3: ['#EEE6F6', '#C9B8E6'], es4: ['#FCE9E8', '#F2C6CB'], es5: ['#F6ECD9', '#E2CFA9'],
    la1: ['#E4EEF6', '#BFD3E2'], la2: ['#F6E2D3', '#E3B79B'], la3: ['#E6E9F6', '#B9C6E4'], la4: ['#EAF0DA', '#BFCBA0'], la5: ['#FBEBD6', '#E7B7BC'],
    cg1: ['#E4F0E4', '#B5D3B5'], cg2: ['#E6EAF6', '#B7C3E6'], cg3: ['#F3E6D3', '#DDBF94'], cg4: ['#FBE8EF', '#EFC3D4'], cg5: ['#E6F3E0', '#B9DDB0']
  };
  const scene = id => (SCENES[SCENE_OF[id] || id] || SCENES.lectura)();

  /* ---------------- imágenes de pista (una ilustración por palabra) ---------------- */
  const EM = `LIBRO:📖 PAGINA:📄 CAPITULO:🔖 LECTOR:🤓 AUTOR:🖊️ TOMO:📚 NOVELA:📕 POEMA:🌹 CUENTO:🧚 PROLOGO:🚪 EPILOGO:🌅 TRAMA:🕸️ LOMO:📗 PORTADA:📘 TINTA:🖋️ VERSO:🎶 RIMA:🔔 FABULA:🦊 TITULO:🏷️ LECTURA:👓 PERSONAJE:🎭 ESTROFA:📜 SINOPSIS:📝 ANTOLOGIA:🗂️ TEATRO:🎭 ESCRITOR:✍️
ESTANTE:📚 ESCALERA:🪜 CATALOGO:🗃️ FICHA:🗂️ PRESTAMO:🤝 SILENCIO:🤫 ARCHIVO:🗄️ PERGAMINO:📜 PLUMA:✒️ TINTERO:🖋️ VELA:🕯️ CANDELABRO:🕯️ ALFOMBRA:🟥 CORTINA:🪟 SALA:🏛️ MESA:🍽️ SILLON:🛋️ LAMPARA:💡 GLOBO:🌍 MAPA:🗺️ RELOJ:⏰ BUHO:🦉 MANUSCRITO:📜 SELLO:📮 LACRE:🔴 CARTA:💌
HECHIZO:🪄 VARITA:🪄 MAGO:🧙 BRUJA:🧹 POCION:🧪 CONJURO:🔮 RUNA:🪨 AMULETO:🧿 TALISMAN:🧿 DUENDE:🧝 HADA:🧚 DRAGON:🐉 UNICORNIO:🦄 GRIMORIO:📕 ORACULO:🔮 ESPEJO:🪞 CALDERO:🍲 ESCOBA:🧹 ENCANTO:💫 MAGIA:✨ ESTRELLA:⭐ LUNA:🌙 SORTILEGIO:🌀 FENIX:🔥 GNOMO:🍄
VERSALLES:🏰 PALACIO:🏰 REINA:👸 REY:🤴 CORTE:👑 PELUCA:💇 ABANICO:🌸 CORSE:👗 VESTIDO:👗 ENCAJE:🧵 SEDA:🎀 TERCIOPELO:🟥 ESPEJOS:🪞 JARDIN:🌳 FUENTE:⛲ SALON:🕯️ BAILE:💃 MINUETO:🎻 MACARON:🍬 ROSA:🌹 ORO:🥇 FRANCIA:🇫🇷 PARIS:🗼 ROCOCO:🎨 CONCHA:🐚
CERVANTES:🖋️ QUIJOTE:🐴 HOMERO:🏛️ ILIADA:🛡️ ODISEA:⛵ DANTE:🔥 HAMLET:💀 SHAKESPEARE:🎭 BORGES:📚 ALEPH:🔤 MACONDO:🌧️ NERUDA:🌊 LORCA:🌙 VERNE:🚀 ALICIA:🐇 HUGO:🔔 JULIETA:💘 DRACULA:🧛 PINOCHO:🤥 PRINCIPITO:🌹 SANCHO:🐴 DULCINEA:💐 MARQUEZ:🦋
LIBER:📖 AQUA:💧 TERRA:🌍 IGNIS:🔥 VENTUS:🌬️ SOL:☀️ STELLA:⭐ HOMO:🧑 VIR:👨 FEMINA:👩 PUER:👦 PUELLA:👧 AMICUS:🤝 VITA:🌱 MORS:💀 LUX:💡 NOX:🌃 DIES:🌞 ANNUS:📅 MARE:🌊 URBS:🏙️ VIA:🛣️ PAX:🕊️ BELLUM:⚔️ NOMEN:🏷️ VERBUM:💬
DOMUS:🏠 PORTA:🚪 FENESTRA:🪟 MENSA:🍽️ SELLA:🪑 LECTUS:🛏️ CULINA:🍳 HORTUS:🌻 ATRIUM:🏛️ PANIS:🍞 VINUM:🍷 OLEUM:🫒 CIBUS:🍖 LAC:🥛 CARO:🥩 POMUM:🍎 LUCERNA:🪔 TECTUM:🏘️ MURUS:🧱 SERVUS:⛓️ DOMINUS:🧔 MATER:👩 PATER:👨 FILIUS:👦 FILIA:👧 FRATER:👬 SOROR:👭
IUPPITER:⚡ IUNO:👑 MARS:⚔️ VENUS:💘 MINERVA:🦉 APOLLO:🎵 DIANA:🏹 NEPTUNUS:🔱 VULCANUS:🔨 MERCURIUS:👟 CERES:🌾 BACCHUS:🍇 VESTA:🔥 PLUTO:💀 SATURNUS:⏳ DEUS:☁️ DEA:✨ TEMPLUM:🏛️ ARA:🔥 HEROS:🦸 HERCULES:💪 ULIXES:⛵ ROMA:🏛️ ROMULUS:🐺 REMUS:🐺 AENEAS:🛡️
CANIS:🐕 FELIS:🐈 EQUUS:🐎 BOS:🐄 LUPUS:🐺 URSUS:🐻 LEO:🦁 AQUILA:🦅 AVIS:🐦 PISCIS:🐟 SERPENS:🐍 APIS:🐝 MUS:🐭 PORCUS:🐖 OVIS:🐑 CAPRA:🐐 ASINUS:🫏 CERVUS:🦌 ARBOR:🌳 FLOS:🌸 HERBA:🌿 SILVA:🌲 MONS:⛰️ FLUMEN:🏞️ LACUS:🏞️ SAXUM:🪨 CAELUM:☁️
AMOR:❤️ SPES:🌅 FIDES:🤝 VIRTUS:💪 GLORIA:🏆 LEX:⚖️ IUS:⚖️ POPULUS:👥 REX:🤴 CONSUL:🏛️ SENATUS:🏛️ LEGIO:🛡️ MILES:🪖 GLADIUS:🗡️ SCUTUM:🛡️ AMARE:💕 VIDERE:👁️ LEGERE:📖 SCRIBERE:✍️ DOCERE:📢 DISCERE:🎓 VENIRE:🚶 SUM:🙋 ESSE:🌟 VERITAS:🔍 SAPIENTIA:🦉 SCIENTIA:🔬`;
  const EMAP = {};
  EM.split(/\s+/).forEach(p => { const i = p.indexOf(':'); if (i > 0) EMAP[p.slice(0, i)] = p.slice(i + 1); });
  const emoji = ans => EMAP[ans] || null;
  /* los bancos nuevos traen su emoji como 3.er elemento: [RESPUESTA, pista, emoji] */
  function register(data) { Object.keys(data).forEach(l => data[l].forEach(s => s.words.forEach(w => { if (w[2] && !EMAP[w[0]]) EMAP[w[0]] = w[2]; }))); }

  const PRAISE = ['¡Magnifique!', '¡Qué letras tan bonitas!', '¡Esa palabra brilla!', '¡Bravo, lector!', '¡Eso es!', '¡Mon Dieu, qué talento!', '¡Otra vela encendida!'];
  const OOPS = ['Hmm… algo no cuadra', 'Casi… revisa las cruzadas', 'Esa no encaja, ¡ánimo!'];
  const HINTS = ['Un secreto entre libros…', '¡Toma, una ayudita!', 'Shhh, no se lo digas a nadie'];
  const POKE = ['¡Cosquillas, me haces cosquillas!', '¡Vamos, una palabra más!', 'Soy un libro, ¡pero tengo corazón!', '¿Leemos otro capítulo?', 'Bibliothèque Enchantée te saluda'];

  root.CruciArt = { mascot, scene, emoji, register, THEME, PRAISE, OOPS, HINTS, POKE, sceneKey: id => SCENE_OF[id] || id };
})(window);
