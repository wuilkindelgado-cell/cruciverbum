/* Cruciverbum Enchanté — crucigrama del universo de Bibliothèque Enchantée */
(function () {
  'use strict';
  const DATA = window.CRUCI_DATA, Gen = window.CruciGen, Art = window.CruciArt, Story = window.CRUCI_STORY;
  const VERSION = '1.3.0';
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const LVLS = 20;                        // niveles por salón
  const UNLOCK = [0, 24, 54, 90, 132];    // estrellas necesarias para abrir cada salón
  const RANKS = ['Aprendiz de Biblioteca', 'Lector Curioso', 'Escriba', 'Bibliotecario', 'Archivista', 'Erudito', 'Maestro de Letras', 'Gran Bibliotecario de Versalles'];
  const TH = [0, 100, 300, 650, 1100, 1800, 2800, 4200];
  const LANGNAME = { es: 'Español', la: 'Latina', cg: 'Cultura' };
  Art.register(DATA);

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ====================== estado y persistencia ====================== */
  const KEY = 'cruciverbum.v1';
  const DEF = () => ({
    name: '', lang: 'es', xp: 0, plumas: 12, stars: {}, ach: {},
    stats: { done: 0, words: 0, wordsLa: 0, wordsCg: 0, hints: 0, daily: 0, custom: 0, perfect: 0, fast: 0, mixed: 0, duels: 0 }, gtype: 'c',
    streak: { n: 0, last: '' }, dailyDone: {}, saves: {}, library: [],
    settings: { sound: true, haptic: true, pics: true, rival: true }, seenHelp: false, fav: '', story: { seen: {}, relics: {} }
  });
  let S;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}'), d = DEF();
    S = Object.assign(d, raw);
    S.stats = Object.assign(d.stats, raw.stats || {});
    S.settings = Object.assign(d.settings, raw.settings || {});
    S.streak = Object.assign(d.streak, raw.streak || {});
    S.story = Object.assign(d.story, raw.story || {}); S.story.seen = S.story.seen || {}; S.story.relics = S.story.relics || {};
  } catch (e) { S = DEF(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* modo privado */ } }

  /* ====================== rangos / niveles de lector ====================== */
  function rankInfo(xp) {
    let i = 0; while (i + 1 < TH.length && xp >= TH[i + 1]) i++;
    const lo = TH[i], hi = TH[i + 1];
    return { i, name: RANKS[i], lo, hi, pct: hi ? (xp - lo) / (hi - lo) : 1 };
  }

  /* ====================== campaña ====================== */
  const lvIdT = (type, lang, si, li) => `${type === 'x' ? 'x' : ''}${lang}-${si + 1}-${li + 1}`;
  const lvId = (lang, si, li) => lvIdT(S.gtype, lang, si, li);
  const dkey = lang => (S.gtype === 'x' ? 'x' : '') + lang + '-' + today();
  const storyOn = lang => !!Story[lang] && S.gtype !== 'x';
  const salonStars = (lang, si) => { let t = 0; for (let l = 0; l < LVLS; l++) t += S.stars[lvId(lang, si, l)] || 0; return t; };
  const totalStars = lang => DATA[lang].reduce((t, _, si) => t + salonStars(lang, si), 0);
  const salonOpen = (lang, si) => totalStars(lang) >= UNLOCK[si];
  const levelOpen = (lang, si, li) => salonOpen(lang, si) && (li === 0 || (S.stars[lvId(lang, si, li - 1)] || 0) > 0);
  const nextLevel = lang => {
    for (let si = 0; si < DATA[lang].length; si++) for (let li = 0; li < LVLS; li++)
      if (levelOpen(lang, si, li) && !S.stars[lvId(lang, si, li)]) return { si, li };
    return null;
  };
  const pcache = {};
  function levelPuzzle(lang, si, li) {
    const id = lvId(lang, si, li);
    if (!pcache[id]) {
      const { n, dim } = Gen.levelParams(si, li), pool = DATA[lang][si].words.map(([a, c]) => ({ a, c }));
      pcache[id] = S.gtype === 'x'
        ? Gen.toMixed(Gen.build(pool, n, id, dim - 1), id, Math.max(0.08, 0.34 - li * 0.013))
        : Gen.build(pool, n, id, dim);
    }
    return pcache[id];
  }
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function dailyPuzzle(lang) {
    const pool = []; DATA[lang].forEach(s => s.words.forEach(([a, c]) => pool.push({ a, c })));
    const seed = 'daily-' + (S.gtype === 'x' ? 'x' : '') + lang + '-' + today();
    return S.gtype === 'x' ? Gen.toMixed(Gen.build(pool, 11, seed, 11), seed, 0.2) : Gen.build(pool, 11, seed, 12);
  }

  /* ====================== logros ====================== */
  const ACH = [
    { id: 'first', i: '📜', n: 'Primera página', d: 'Completa tu primer crucigrama', t: s => s.stats.done >= 1 },
    { id: 'five', i: '📚', n: 'Lector asiduo', d: 'Completa 5 crucigramas', t: s => s.stats.done >= 5 },
    { id: 'tw5', i: '🐀', n: 'Rata de biblioteca', d: 'Completa 25 crucigramas', t: s => s.stats.done >= 25 },
    { id: 'nohint', i: '✒️', n: 'Sin ayuda', d: 'Completa uno sin usar pistas', t: s => s.stats.perfect >= 1 },
    { id: 'gold10', i: '🌟', n: 'Diez estrellas de oro', d: 'Logra 3 estrellas en 10 niveles', t: s => s.stats.perfect >= 10 },
    { id: 'salon', i: '🏰', n: 'Dueño del salón', d: 'Completa los 20 niveles de un salón', t: s => ['c', 'x'].some(ty => Object.keys(DATA).some(l => DATA[l].some((_, si) => { for (let k = 0; k < LVLS; k++) if (!s.stars[lvIdT(ty, l, si, k)]) return false; return true; }))) },
    { id: 'latin', i: '🏛️', n: 'Salve!', d: 'Completa un nivel de latín', t: s => Object.keys(s.stars).some(k => /^x?la-/.test(k)) },
    { id: 'latin50', i: '🦉', n: 'Lingua Latina', d: 'Escribe 50 palabras en latín', t: s => s.stats.wordsLa >= 50 },
    { id: 'words100', i: '✍️', n: 'Cien palabras', d: 'Escribe 100 palabras correctas', t: s => s.stats.words >= 100 },
    { id: 'st3', i: '🔥', n: 'Constante', d: 'Racha de 3 días jugando', t: s => s.streak.n >= 3 },
    { id: 'st7', i: '🕯️', n: 'Semana encantada', d: 'Racha de 7 días jugando', t: s => s.streak.n >= 7 },
    { id: 'daily', i: '☀️', n: 'Crucigrama del día', d: 'Completa un crucigrama diario', t: s => s.stats.daily >= 1 },
    { id: 'fast', i: '⚡', n: 'Relámpago', d: 'Termina uno con muy pocos segundos por palabra', t: s => s.stats.fast >= 1 },
    { id: 'mine', i: '💌', n: 'Mi biblioteca cobra vida', d: 'Completa un crucigrama con tus libros', t: s => s.stats.custom >= 1 },
    { id: 'story1', i: '🔖', n: 'Primera Reliquia', d: 'Consigue tu primera Reliquia de la historia', t: s => Object.keys(s.story.relics).length >= 1 },
    { id: 'story5', i: '🏺', n: 'Colección completa', d: 'Reúne las 5 Reliquias de una historia', t: s => ['es', 'la'].some(l => [0, 1, 2, 3, 4].every(i => s.story.relics[l + '-' + i])) },
    { id: 'storyfin', i: '📔', n: 'Fin del cuento', d: 'Termina una de las historias', t: s => !!(s.story.seen['es:e'] || s.story.seen['la:e']) },
    { id: 'storyboth', i: '📚', n: 'Dos historias', d: 'Termina las dos historias', t: s => !!(s.story.seen['es:e'] && s.story.seen['la:e']) },
    { id: 'mix1', i: '🧩', n: 'Crucigramista mixto', d: 'Completa tu primer crucigrama Mixto', t: s => s.stats.mixed >= 1 },
    { id: 'mix10', i: '🎯', n: 'Maestro de fichas', d: 'Completa 10 crucigramas Mixtos', t: s => s.stats.mixed >= 10 },
    { id: 'duel1', i: '🦋', n: 'Domador de polillas', d: 'Gana un duelo contra la Polilla Gris', t: s => s.stats.duels >= 1 },
    { id: 'duel10', i: '🏆', n: 'Terror de las polillas', d: 'Gana 10 duelos contra la Polilla', t: s => s.stats.duels >= 10 },
    { id: 'cg1', i: '🌍', n: 'Curioso del mundo', d: 'Completa un nivel de Cultura', t: s => Object.keys(s.stars).some(k => /^x?cg-/.test(k)) },
    { id: 'cg60', i: '🎓', n: 'Sabelotodo', d: 'Escribe 60 palabras de Cultura', t: s => s.stats.wordsCg >= 60 },
    { id: 'rank5', i: '🧐', n: 'Erudito', d: 'Alcanza el nivel 6 de lector', t: s => rankInfo(s.xp).i >= 5 },
    { id: 'rank8', i: '👑', n: 'Gran Bibliotecario', d: 'Alcanza el máximo nivel de lector', t: s => rankInfo(s.xp).i >= 7 }
  ];
  function checkAch() {
    const nuevos = [];
    for (const a of ACH) if (!S.ach[a.id] && a.t(S)) { S.ach[a.id] = Date.now(); S.plumas += 5; nuevos.push(a); }
    return nuevos;
  }

  /* ====================== sonido y háptica ====================== */
  let ac = null;
  function audio() {
    if (!S.settings.sound) return null;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { return null; }
    return ac;
  }
  function tone(f, t0, d, type, g) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), v = a.createGain(), t = a.currentTime + t0;
    o.type = type || 'sine'; o.frequency.value = f;
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g || 0.1, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
  }
  const sfx = {
    tap: () => tone(620, 0, 0.07, 'triangle', 0.05),
    type: () => tone(900 + Math.random() * 250, 0, 0.03, 'triangle', 0.022),
    del: () => tone(330, 0, 0.07, 'triangle', 0.05),
    word: () => { tone(784, 0, 0.18, 'sine', 0.1); tone(1175, 0.09, 0.3, 'sine', 0.09); },
    err: () => tone(190, 0, 0.18, 'sawtooth', 0.04),
    hint: () => { tone(880, 0, 0.12, 'sine', 0.08); tone(660, 0.08, 0.2, 'sine', 0.07); },
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.5, 'sine', 0.09)),
    up: () => [392, 523, 659, 784, 1047, 1568].forEach((f, i) => tone(f, i * 0.09, 0.6, 'triangle', 0.08))
  };
  function haptic(kind) {
    if (!S.settings.haptic) return;
    const n = kind === 'win' ? 3 : kind === 'word' ? 2 : 1;
    if (navigator.vibrate) { navigator.vibrate(kind === 'win' ? [30, 40, 30, 40, 60] : kind === 'word' ? [20, 30, 20] : 8); return; }
    // iPhone (iOS 17.4+): el interruptor nativo de Safari produce un toque háptico
    const lab = $('#hapt');
    for (let i = 0; i < n; i++) setTimeout(() => { try { lab.click(); } catch (e) { /* sin háptica */ } }, i * 90);
  }

  /* ====================== utilidades de interfaz ====================== */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400);
  }
  function modal(html, onclick) {
    const m = $('#modal'); m.hidden = false;
    m.innerHTML = '<div class="dlg gilt">' + html + '</div>';
    m.onclick = e => {
      const b = e.target.closest('[data-m]');
      if (b) { onclick && onclick(b.dataset.m, b); return; }
      if (e.target === m && !m.dataset.lock) closeModal();
    };
  }
  function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; delete m.dataset.lock; }
  function confetti() {
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = ['#C9A227', '#F4CBCC', '#BFD3E2', '#9BA97C', '#B04A56', '#FBEBC0'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; p.style.animationDelay = Math.random() * 0.6 + 's';
      c.appendChild(p);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  }
  const GREET = ['¡Hoy huele a papel nuevo y tinta fresca!', 'Las palabras te esperan en el salón.', 'Un crucigrama antes de dormir… ¡y mañana otro!', 'Cada letra es una vela que se enciende.', 'Los libros susurran: «prueba una más».'];

  /* ====================== navegación ====================== */
  let view = 'home', G = null, timer = null;
  const app = () => $('#app');
  function theme(id) {
    const t = (id && Art.THEME[id]) || ['#F7EEDF', '#E8DAC3'], r = document.body.style;
    r.setProperty('--bg1', t[0]); r.setProperty('--bg2', t[1]);
  }
  function motes() {
    const m = $('#motes'); if (!m || m.children.length) return;
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('i'), sz = 4 + Math.random() * 7;
      p.style.cssText = `left:${Math.random() * 100}%;width:${sz}px;height:${sz}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 14}s;--sw:${Math.round(Math.random() * 80 - 40)}px`;
      m.appendChild(p);
    }
  }
  function go(v, arg) {
    stopTimer(); view = v; theme(null);
    const fn = { home, campaign, salon, library, achievements, settings, help, diary }[v];
    fn(arg);
    const sc = $('.scroll'); if (sc) sc.scrollTop = 0;
  }
  const back = (to, arg, title, sub) => `<div class="bar"><button class="iconbtn gilt" data-go="${to}" data-arg="${arg == null ? '' : arg}" aria-label="Volver">‹</button><div class="t">${title}${sub ? '<small>' + sub + '</small>' : ''}</div><span style="width:42px"></span></div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b && !e.target.closest('#modal')) { sfx.tap(); haptic('tap'); const a = b.dataset.arg; go(b.dataset.go, a === '' ? undefined : (isNaN(a) ? a : +a)); }
  });

  /* ====================== INICIO ====================== */
  function home() {
    const r = rankInfo(S.xp), lang = S.lang, nl = nextLevel(lang), dd = !!S.dailyDone[dkey(lang)];
    app().innerHTML = `
      <div class="scroll">
        <div class="herobox gilt"><div class="hb">${Art.scene('es1')}</div>
          <h1 class="title-script">Cruciverbum Enchanté</h1>
          <div class="hero"><div class="sub">el crucigrama de la Bibliothèque Enchantée</div></div>
          <div class="mrow" data-act="poke">${Art.mascot(streakNow() > 0 ? 'happy' : 'idle', 96)}
            <div class="sbub in" id="sbub">${esc(S.name ? S.name + ': ' : '')}${esc(GREET[new Date().getDate() % GREET.length])}</div></div></div>
        <div class="rankcard gilt">
          <div class="row"><div><div class="muted">Nivel ${r.i + 1} de lector</div><div class="rn">${esc(r.name)}</div></div><span class="sp"></span><div class="disp" style="font-size:30px">${['📖', '👓', '🖋️', '🗝️', '🗄️', '🧐', '🎓', '👑'][r.i]}</div></div>
          <div class="xpbar"><i style="width:${Math.round(r.pct * 100)}%"></i></div>
          <div class="muted" style="margin-top:5px">${r.hi ? S.xp + ' / ' + r.hi + ' XP' : S.xp + ' XP · ¡nivel máximo!'}</div>
        </div>
        <div class="stats"><span class="pill gilt">✒️ ${S.plumas}</span><span class="pill gilt">🔥 ${streakNow()}</span><span class="pill gilt">⭐ ${totalStars(lang)}</span></div>
        <div class="langsw">${Object.keys(LANGNAME).map(l => `<button data-lang="${l}" class="${l === lang ? 'on' : ''}">${LANGNAME[l]}</button>`).join('')}</div>
        <div class="langsw typesw">${[['c', '✏️ Clásico'], ['x', '🧩 Mixto']].map(([t, n]) => `<button data-gt="${t}" class="${t === S.gtype ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div class="menu">
          <button class="card gilt" data-act="continue"><span class="ic">${nl ? DATA[lang][nl.si].emoji : '🏆'}</span><span class="tx"><b>${nl ? 'Continuar la campaña' : 'Campaña completada'}</b><span>${nl ? DATA[lang][nl.si].fr + ' · nivel ' + (nl.li + 1) : 'Rejuega niveles para ganar más estrellas'}</span></span></button>
          <button class="card gilt" data-go="campaign"><span class="ic">🏰</span><span class="tx"><b>Salones y niveles</b><span>${DATA[lang].length} salones · ${LVLS} niveles cada uno</span></span><span class="badge">${totalStars(lang)}⭐</span></button>
          <button class="card gilt" data-go="diary"><span class="ic">📔</span><span class="tx"><b>Diario del Libro</b><span>${esc((Story[lang] || Story.es).title)} · historia y Reliquias</span></span><span class="badge">${relicCount('es') + relicCount('la')}/10</span></button>
          <button class="card gilt" data-act="daily"><span class="ic">☀️</span><span class="tx"><b>Crucigrama diario</b><span>Uno nuevo cada día · +25 XP</span></span><span class="badge ${dd ? 'ok' : ''}">${dd ? '✓ hecho' : 'nuevo'}</span></button>
          <button class="card gilt" data-go="library"><span class="ic">💌</span><span class="tx"><b>Mi biblioteca</b><span>Crucigramas con tus propios libros</span></span><span class="badge">${S.library.length}</span></button>
          <button class="card gilt" data-go="achievements"><span class="ic">🏅</span><span class="tx"><b>Logros</b><span>${Object.keys(S.ach).length} de ${ACH.length} desbloqueados</span></span></button>
          <button class="card gilt" data-go="settings"><span class="ic">⚙️</span><span class="tx"><b>Ajustes y ayuda</b><span>Sonido, vibración, cómo jugar</span></span></button>
        </div>
      </div>`;
    app().onclick = e => {
      const lb = e.target.closest('[data-lang]');
      if (lb) { S.lang = lb.dataset.lang; save(); sfx.tap(); home(); return; }
      const tb = e.target.closest('[data-gt]');
      if (tb) { S.gtype = tb.dataset.gt; save(); sfx.tap(); haptic('tap'); home(); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      sfx.tap(); haptic('tap');
      if (a.dataset.act === 'poke') {
        const b = $('#sbub'), m = a.querySelector('.mas'); if (!b) return;
        b.textContent = Art.POKE[Math.floor(Math.random() * Art.POKE.length)]; b.classList.remove('in'); void b.offsetWidth; b.classList.add('in');
        m.outerHTML = Art.mascot('cheer', 96); sfx.word(); haptic('word');
        setTimeout(() => { const mm = a.querySelector('.mas'); if (mm) mm.outerHTML = Art.mascot('happy', 96); }, 1400);
        return;
      }
      if (a.dataset.act === 'continue') { const n = nextLevel(S.lang); if (n) playLevel(S.lang, n.si, n.li); else go('campaign'); }
      if (a.dataset.act === 'daily') playDaily();
    };
    if (!S.name && !S.seenHelp) welcome();
  }
  function streakNow() {
    const y = new Date(); y.setDate(y.getDate() - 1);
    const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    return (S.streak.last === today() || S.streak.last === ys) ? S.streak.n : 0;
  }
  function welcome() {
    $('#modal').dataset.lock = '1';
    modal(`<div style="display:flex;justify-content:center">${Art.mascot('happy', 110)}</div><h3>Bienvenue…</h3>
      <p>Soy el libro de esta biblioteca y hoy te propongo un reto: <b>resolver crucigramas encantados</b> en español, en latín y de cultura general, en formato clásico o mixto con fichas, subir de nivel y ganar rangos.</p>
      <p class="muted">¿Cómo te llamo?</p>
      <input class="field" id="nm" maxlength="24" placeholder="Tu nombre o apodo" autocomplete="off">
      <p class="muted" style="margin-top:12px">¿Cuál es tu libro favorito? (opcional: yo seré ese libro)</p>
      <input class="field" id="fav" maxlength="40" placeholder="Ej.: El Principito" autocomplete="off">
      <button class="btn" data-m="ok">Entrar a la biblioteca</button>`, (m) => {
      S.name = ($('#nm').value || '').trim().slice(0, 24); S.fav = ($('#fav').value || '').trim().slice(0, 40); S.seenHelp = true; save(); closeModal(); sfx.up(); home();
    });
  }

  /* ====================== CAMPAÑA ====================== */
  function campaign() {
    const lang = S.lang;
    app().innerHTML = back('home', '', 'Salones', LANGNAME[lang] + (S.gtype === 'x' ? ' · Mixto' : '') + ' · ' + totalStars(lang) + ' ⭐') + `<div class="scroll">` +
      DATA[lang].map((s, si) => {
        const open = salonOpen(lang, si), st = salonStars(lang, si);
        return `<button class="salon gilt ${open ? '' : 'locked'}" data-s="${si}">
          <div class="sbanner ${open ? '' : 'lk'}">${Art.scene(s.id)}${open ? '' : '<span class="lockic">🔒</span>'}
            <div class="sov"><span style="font-size:26px">${s.emoji}</span><div><b>${esc(s.fr)}</b><small>${esc(s.sub)}</small></div><span class="badge ${st === LVLS * 3 ? 'ok' : ''}">${st}/${LVLS * 3}⭐</span></div></div>
          <div class="mini"><i style="width:${st / (LVLS * 3) * 100}%"></i></div>
          ${open ? '' : `<div class="muted" style="margin-top:6px">Necesitas ${UNLOCK[si]} ⭐ (te faltan ${UNLOCK[si] - totalStars(lang)})</div>`}</button>`;
      }).join('') + '</div>';
    app().onclick = e => {
      const b = e.target.closest('[data-s]'); if (!b) return;
      const si = +b.dataset.s;
      if (!salonOpen(lang, si)) { sfx.err(); haptic('tap'); toast('Salón cerrado: reúne ' + UNLOCK[si] + ' ⭐ para abrirlo'); return; }
      sfx.tap(); haptic('tap'); go('salon', si);
    };
    if (storyOn(lang)) runScenes([sProlog(lang)]);
  }
  function salon(si) {
    const lang = S.lang, s = DATA[lang][si], cur = nextLevel(lang), W = 340, STEP = 86, TOP = 50;
    const Ht = (LVLS - 1) * STEP + TOP * 2 + 10;
    // el nivel 1 abajo y el último arriba, en zigzag
    const pts = Array.from({ length: LVLS }, (_, i) => ({ x: W / 2 + Math.sin(i * 1.3 + 0.4) * W * 0.27, y: (LVLS - 1 - i) * STEP + TOP + 6 }));
    let d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2; d += ` C${a.x.toFixed(1)} ${m} ${b.x.toFixed(1)} ${m} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`; }
    const nodes = pts.map((p, li) => {
      const st = S.stars[lvId(lang, si, li)] || 0, open = levelOpen(lang, si, li), isCur = cur && cur.si === si && cur.li === li;
      return `<button class="lvn gilt ${open ? (st ? 'done' : '') : 'lock'} ${isCur ? 'cur' : ''}" data-l="${li}" style="left:${(p.x / W * 100).toFixed(2)}%;top:${(p.y / Ht * 100).toFixed(2)}%">
        ${open ? li + 1 : '🔒'}${st ? `<span class="st">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>` : ''}
        ${isCur ? `<span class="mm">${Art.mascot('wow', 52)}</span>` : ''}${li === LVLS - 1 ? '<span class="cr">👑</span>' : ''}</button>`;
    }).join('');
    const tot = salonStars(lang, si);
    app().innerHTML = back('campaign', '', esc(s.fr), esc(s.sub) + (S.gtype === 'x' ? ' · Mixto' : '')) + `<div class="scroll">
      <div class="mapbanner">${Art.scene(s.id)}<div class="sov"><span style="font-size:30px">${s.emoji}</span><div style="flex:1"><b>${esc(s.fr)}</b></div><span class="badge">${tot}/${LVLS * 3}⭐</span></div></div>
      <div class="mapwrap" style="aspect-ratio:${W}/${Ht}"><svg class="path" viewBox="0 0 ${W} ${Ht}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#C9A227" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11" opacity=".75"/></svg>${nodes}</div>
      <p class="muted" style="text-align:center;margin-top:14px">Completa un nivel para abrir el siguiente.<br>Sin pistas = 3 estrellas.</p></div>`;
    app().onclick = e => {
      const b = e.target.closest('[data-l]'); if (!b) return;
      const li = +b.dataset.l;
      if (!levelOpen(lang, si, li)) { sfx.err(); toast('Completa el nivel anterior'); return; }
      sfx.tap(); haptic('tap'); playLevel(lang, si, li);
    };
    if (salonOpen(lang, si)) runScenes(introScenes(lang, si));
    setTimeout(() => { const cn = $('.lvn.cur'); if (cn && view === 'salon') cn.scrollIntoView({ block: 'center' }); }, 60);
  }

  /* ====================== JUEGO ====================== */
  function playLevel(lang, si, li) {
    const id = lvId(lang, si, li);
    const start = () => startGame({ id, kind: 'campaign', lang, si, li, mixed: S.gtype === 'x', P: levelPuzzle(lang, si, li), title: `${DATA[lang][si].fr}`, sub: `Nivel ${li + 1}` });
    const sc = introScenes(lang, si);
    if (sc.length) runScenes(sc, start); else start();
  }
  function playDaily() {
    const lang = S.lang, id = 'D-' + dkey(lang), done = !!S.dailyDone[dkey(lang)];
    startGame({ id, kind: 'daily', lang, dkey: dkey(lang), mixed: S.gtype === 'x', P: dailyPuzzle(lang), title: 'Crucigrama diario', sub: today(), practice: done });
    if (done) toast('Ya lo completaste hoy: esta vez es práctica');
  }
  function playCustom() {
    const pool = S.library.filter(w => w.a.length >= 3 && w.a.length <= 11);
    const P = Gen.build(pool, Math.min(12, pool.length), 'c' + Date.now(), 12);
    if (!P || P.words.length < 4) { toast('No pude armar el crucigrama: añade más palabras'); return; }
    startGame({ id: 'C-' + Date.now(), kind: 'custom', lang: S.lang, P, title: 'Mi biblioteca', sub: 'Crucigrama personal' });
  }

  function startGame(o) {
    const P = o.P;
    G = Object.assign(o, {
      letters: Array.from({ length: P.R }, () => Array(P.C).fill('')), rev: new Set(), bad: new Set(), wdone: new Set(),
      hints: 0, checks: 0, elapsed: 0, done: false, dir: 'A', sel: null, cw: {},
      mixed: !!P.mixed, errors: 0, you: 0, moth: 0, mothSet: new Set(), pre: new Set(P.pre || []), mt: 0
    });
    P.words.forEach((w, wi) => w.cells = Array.from({ length: w.len }, (_, i) => (w.r + (w.dir === 'D' ? i : 0)) * P.C + w.c + (w.dir === 'A' ? i : 0)));
    P.words.forEach((w, wi) => w.cells.forEach(ci => { (G.cw[ci] = G.cw[ci] || {})[w.dir] = wi; }));
    G.pre.forEach(k => { G.letters[Math.floor(k / P.C)][k % P.C] = P.sol[Math.floor(k / P.C)][k % P.C]; });
    P.words.forEach((w, wi) => { if (wordOk(w)) G.wdone.add(wi); });
    const sv = o.kind !== 'custom' && S.saves[o.id];
    if (sv && !o.practice) {
      sv.l.forEach((row, r) => row.forEach((ch, c) => { if (G.letters[r]) G.letters[r][c] = ch; }));
      G.rev = new Set(sv.rev || []); G.hints = sv.hints || 0; G.checks = sv.checks || 0; G.elapsed = sv.elapsed || 0;
      (sv.wd || []).forEach(x => G.wdone.add(x));
      G.errors = sv.errors || 0; G.you = sv.you || 0; G.moth = sv.moth || 0; G.mothSet = new Set(sv.ms || []);
    }
    view = 'game';
    const sal = o.kind === 'campaign' ? DATA[o.lang][o.si] : null;
    G.sceneId = sal ? sal.id : (o.kind === 'daily' ? (o.lang === 'la' ? 'la1' : o.lang === 'cg' ? 'cg1' : 'es1') : 'es5');
    G.mothEvery = Math.max(6, Math.round(18 - (o.li == null ? 6 : o.li) * 0.6));
    G.icon = sal ? sal.emoji : (o.kind === 'daily' ? '☀️' : '💌');
    theme(G.sceneId);
    const first = P.words[0];
    G.sel = { r: first.r, c: first.c }; G.dir = first.dir;
    for (let i = 0; i < P.words.length; i++) {      // primera palabra con espacio libre
      const w = P.words[i]; if (w.cells.some(ci => !G.letters[Math.floor(ci / P.C)][ci % P.C])) { const ci = w.cells.find(ci => !G.letters[Math.floor(ci / P.C)][ci % P.C]); G.sel = { r: Math.floor(ci / P.C), c: ci % P.C }; G.dir = w.dir; break; }
    }
    if (G.mixed) mixInit();
    renderGame(); startTimer();
  }

  function renderGame() {
    if (G.mixed) return renderMixed();
    const P = G.P;
    const kb = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    app().innerHTML = `
      <div class="gbar"><div class="gbg">${Art.scene(G.sceneId)}</div><button class="iconbtn gilt" data-act="exit" aria-label="Salir">‹</button>
        <div class="gt">${esc(G.title)}<small>${esc(G.sub)} · <span id="tm">0:00</span> · ✒️ <span id="pl">${S.plumas}</span></small></div>
        <button class="iconbtn gilt" data-act="list" aria-label="Pistas">☰</button></div>
      <div class="gridwrap" id="gw"><div class="grid" id="grid" style="grid-template-columns:repeat(${P.C},var(--cell))">
        ${Array.from({ length: P.R * P.C }, (_, i) => {
          const r = Math.floor(i / P.C), c = i % P.C, ch = P.sol[r][c];
          if (!ch) return '<div class="cell b"></div>';
          const w = P.words.find(w => w.r === r && w.c === c);
          return `<div class="cell" data-i="${i}">${w ? '<span class="n">' + w.num + '</span>' : ''}<span class="ch"></span></div>`;
        }).join('')}</div></div>
      <div class="cluebar gilt"><button class="ar" data-act="prev" aria-label="Pista anterior">◀</button>
        <div class="pic" id="pic" aria-hidden="true"></div>
        <button class="ct" data-act="flip"><b id="cn"></b><span id="ctx"></span></button>
        <button class="ar" data-act="next" aria-label="Pista siguiente">▶</button></div>
      <div class="tools"><button data-act="hl"><b>✒️ 1</b>Revelar letra</button><button data-act="hw"><b>✒️ 3</b>Revelar palabra</button><button data-act="hc"><b>✒️ 1</b>Revisar</button></div>
      <div class="kb">${kb.map((row, ri) => `<div class="kr">${ri === 2 ? '<button class="k w" data-act="flip" aria-label="Cambiar dirección">⇄</button>' : ''}${[...row].map(k => `<button class="k" data-k="${k}">${k}</button>`).join('')}${ri === 2 ? '<button class="k w" data-k="⌫" aria-label="Borrar">⌫</button>' : ''}</div>`).join('')}</div>`;
    fit(); paint();
    const grid = $('#grid');
    grid.onpointerdown = e => { const c = e.target.closest('.cell[data-i]'); if (!c) return; e.preventDefault(); const i = +c.dataset.i; selectCell(Math.floor(i / P.C), i % P.C, true); sfx.tap(); haptic('tap'); };
    app().onpointerdown = e => {
      const k = e.target.closest('[data-k]');
      if (k) { e.preventDefault(); key(k.dataset.k); return; }
    };
    app().onclick = e => {
      const a = e.target.closest('[data-act]'); if (!a) return;
      ({ exit: exitGame, list: showClues, prev: () => stepWord(-1), next: () => stepWord(1), flip: flipDir, hl: hintLetter, hw: hintWord, hc: hintCheck })[a.dataset.act]();
    };
  }
  function fit() {
    const gw = $('#gw'); if (!gw || !G) return;
    const w = gw.clientWidth - 28, h = gw.clientHeight - 24;
    const cell = Math.floor(Math.max(18, Math.min(w / G.P.C, h / G.P.R, 46)) - 2);
    document.documentElement.style.setProperty('--cell', cell + 'px');
  }
  window.addEventListener('resize', () => { if (view === 'game') fit(); });

  const activeWord = () => { const cw = G.cw[G.sel.r * G.P.C + G.sel.c]; return G.P.words[cw[G.dir] != null ? cw[G.dir] : cw[G.dir === 'A' ? 'D' : 'A']]; };
  function selectCell(r, c, tap) {
    const cw = G.cw[r * G.P.C + c]; if (!cw) return;
    if (tap && G.sel.r === r && G.sel.c === c) { if (cw.A != null && cw.D != null) G.dir = G.dir === 'A' ? 'D' : 'A'; }
    else if (cw[G.dir] == null) G.dir = G.dir === 'A' ? 'D' : 'A';
    G.sel = { r, c }; paint();
  }
  function flipDir() {
    const cw = G.cw[G.sel.r * G.P.C + G.sel.c];
    if (cw.A != null && cw.D != null) { G.dir = G.dir === 'A' ? 'D' : 'A'; sfx.tap(); haptic('tap'); paint(); }
    else toast('Aquí solo hay una palabra');
  }
  function stepWord(d) {
    const ws = G.P.words, cur = ws.indexOf(activeWord());
    const w = ws[(cur + d + ws.length) % ws.length];
    const ci = w.cells.find(ci => !G.letters[Math.floor(ci / G.P.C)][ci % G.P.C]) ?? w.cells[0];
    G.dir = w.dir; G.sel = { r: Math.floor(ci / G.P.C), c: ci % G.P.C }; sfx.tap(); haptic('tap'); paint();
  }
  const letterAt = i => G.letters[Math.floor(i / G.P.C)][i % G.P.C];
  const solAt = i => G.P.sol[Math.floor(i / G.P.C)][i % G.P.C];
  const wordOk = w => w.cells.every(ci => letterAt(ci) === solAt(ci));

  function paint() {
    const P = G.P, aw = activeWord(), awSet = new Set(aw.cells), selI = G.sel.r * P.C + G.sel.c;
    document.querySelectorAll('#grid .cell[data-i]').forEach(el => {
      const i = +el.dataset.i, ch = letterAt(i);
      el.querySelector('.ch').textContent = ch;
      el.classList.toggle('sel', i === selI);
      el.classList.toggle('hl', awSet.has(i) && i !== selI);
      el.classList.toggle('rv', G.rev.has(i));
      el.classList.toggle('bad', G.bad.has(i));
      const cw = G.cw[i];
      el.classList.toggle('dn', Object.values(cw).some(wi => G.wdone.has(wi)));
      if (G.mixed) el.classList.toggle('moth', G.mothSet.has(i));
    });
    if (G.mixed) { const awi = P.words.indexOf(aw); document.querySelectorAll('#grid .cl').forEach(el => el.classList.toggle('act', +el.dataset.w === awi)); }
    $('#cn').textContent = (G.mixed ? '' : aw.num + ' ') + (aw.dir === 'A' ? 'Horizontal →' : 'Vertical ↓') + ' · ' + aw.len + ' letras';
    $('#ctx').textContent = aw.clue;
    const pl = $('#pl'); if (pl) pl.textContent = S.plumas;
    const pic = $('#pic');
    if (pic) {
      pic.style.display = S.settings.pics ? '' : 'none';
      if (pic.dataset.k !== aw.ans) { pic.dataset.k = aw.ans; pic.textContent = Art.emoji(aw.ans) || G.icon; pic.classList.remove('pp'); void pic.offsetWidth; pic.classList.add('pp'); }
    }
  }
  /* mascota que reacciona, sobre la barra de pista */
  let sayT;
  function say(text, mood) {
    const bar = $('.cluebar'); if (!bar) return;
    let o = bar.querySelector('.say'); if (!o) { o = document.createElement('div'); o.className = 'say'; bar.appendChild(o); }
    o.innerHTML = Art.mascot(mood || 'happy', 40) + '<span>' + esc(text) + '</span>';
    requestAnimationFrame(() => o.classList.add('on')); clearTimeout(sayT); sayT = setTimeout(() => o.classList.remove('on'), 1900);
  }
  function sparks(el) {
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 4; i++) {
      const s = document.createElement('i'); s.className = 'spk';
      s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
      s.style.setProperty('--dx', (Math.random() * 70 - 35) + 'px'); s.style.setProperty('--dy', (-8 - Math.random() * 55) + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 900);
    }
  }
  function celebrate(wi) {
    const w = G.P.words[wi];
    w.cells.forEach((ci, k) => setTimeout(() => {
      const el = document.querySelector(`#grid .cell[data-i="${ci}"]`); if (!el) return;
      el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); sparks(el);
    }, k * 70));
    const em = Art.emoji(w.ans), gw = $('#gw');
    if (em && gw && S.settings.pics) { const st = document.createElement('div'); st.className = 'stamp'; st.textContent = em; gw.appendChild(st); setTimeout(() => st.remove(), 1300); }
    say(pick(Art.PRAISE), 'happy');
  }
  function popCell(i) { const el = document.querySelector(`#grid .cell[data-i="${i}"]`); if (el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } }

  function key(k) {
    if (!G || G.done) return;
    audio();
    if (G.mixed) { if (k === '⌫') return; const ti = G.rack.indexOf(k); if (ti < 0) { toast('No tienes esa ficha'); return; } tryPlace(G.sel.r * G.P.C + G.sel.c, ti); return; }
    const P = G.P, i = G.sel.r * P.C + G.sel.c, aw = activeWord(), idx = aw.cells.indexOf(i);
    if (k === '⌫') {
      sfx.del(); haptic('tap');
      let t = i;
      if (G.rev.has(i) || !letterAt(i)) { if (idx > 0) t = aw.cells[idx - 1]; }
      if (!G.rev.has(t)) { G.letters[Math.floor(t / P.C)][t % P.C] = ''; G.bad.delete(t); }
      G.sel = { r: Math.floor(t / P.C), c: t % P.C }; paint(); persist(); return;
    }
    if (!/^[A-Z]$/.test(k)) return;
    if (!G.rev.has(i)) { G.letters[G.sel.r][G.sel.c] = k; G.bad.delete(i); popCell(i); }
    sfx.tap(); haptic('tap');
    const wasDone = new Set(G.wdone);
    Object.values(G.cw[i]).forEach(wi => { const w = P.words[wi]; if (wordOk(w)) G.wdone.add(wi); });
    const newly = [...G.wdone].filter(x => !wasDone.has(x));
    // avanzar
    if (newly.length) { sfx.word(); haptic('word'); }
    if (newly.includes(P.words.indexOf(aw))) {   // solo salta si terminaste LA palabra que escribías
      const ws = P.words, start = ws.indexOf(aw);
      for (let s = 1; s <= ws.length; s++) {
        const w = ws[(start + s) % ws.length];
        const ci = w.cells.find(c => !letterAt(c));
        if (ci != null && !G.wdone.has((start + s) % ws.length)) { G.dir = w.dir; G.sel = { r: Math.floor(ci / P.C), c: ci % P.C }; break; }
      }
    } else {
      let nxt = aw.cells.slice(idx + 1).find(c => !letterAt(c));
      if (nxt == null && idx + 1 < aw.cells.length) nxt = aw.cells[idx + 1];
      if (nxt != null) G.sel = { r: Math.floor(nxt / P.C), c: nxt % P.C };
    }
    paint(); persist();
    newly.forEach(celebrate);
    if (!newly.length && aw.cells.every(c => letterAt(c)) && !wordOk(aw)) { sfx.err(); say(pick(Art.OOPS), 'sad'); }
    if (P.words.every(wordOk)) win();
  }
  document.addEventListener('keydown', e => {
    if (view !== 'game' || e.metaKey || e.ctrlKey || !$('#modal').hidden) return;
    if (e.key === 'Backspace') { e.preventDefault(); key('⌫'); }
    else if (/^[a-zA-Z]$/.test(e.key)) key(e.key.toUpperCase());
    else if (e.key === 'Tab') { e.preventDefault(); stepWord(e.shiftKey ? -1 : 1); }
    else if (e.key === ' ') { e.preventDefault(); flipDir(); }
  });

  function persist() {
    if (!G || G.kind === 'custom' || G.done || G.practice) return;
    S.saves[G.id] = { l: G.letters, rev: [...G.rev], hints: G.hints, checks: G.checks, elapsed: G.elapsed, wd: [...G.wdone], errors: G.errors, you: G.you, moth: G.moth, ms: [...G.mothSet] };
    save();
  }
  function startTimer() {
    stopTimer();
    timer = setInterval(() => {
      if (!G || G.done || document.hidden || !$('#modal').hidden) return;
      G.elapsed++; const t = $('#tm'); if (t) t.textContent = Math.floor(G.elapsed / 60) + ':' + String(G.elapsed % 60).padStart(2, '0');
      if (G.elapsed % 15 === 0) persist();
      if (G.mixed && S.settings.rival && ++G.mt >= G.mothEvery) { G.mt = 0; mothMove(); }
    }, 1000);
    const t = $('#tm'); if (t) t.textContent = Math.floor(G.elapsed / 60) + ':' + String(G.elapsed % 60).padStart(2, '0');
  }
  function stopTimer() { clearInterval(timer); timer = null; }

  function spend(n) {
    if (S.plumas < n) { sfx.err(); toast('Te faltan plumas ✒️ · gánalas completando crucigramas'); return false; }
    S.plumas -= n; save(); return true;
  }
  function hintLetter() {
    const i = G.sel.r * G.P.C + G.sel.c;
    if (letterAt(i) === solAt(i)) { toast('Esa letra ya es correcta'); return; }
    if (!spend(1)) return;
    G.letters[G.sel.r][G.sel.c] = solAt(i); G.rev.add(i); G.bad.delete(i); G.hints++; S.stats.hints++;
    if (G.mixed) consume(solAt(i));
    sfx.hint(); haptic('word'); say(pick(Art.HINTS), 'wink'); afterHint(i);
  }
  function hintWord() {
    const aw = activeWord(), falta = aw.cells.filter(ci => letterAt(ci) !== solAt(ci));
    if (!falta.length) { toast('Esa palabra ya está completa'); return; }
    if (!spend(3)) return;
    falta.forEach(ci => { G.letters[Math.floor(ci / G.P.C)][ci % G.P.C] = solAt(ci); G.rev.add(ci); G.bad.delete(ci); if (G.mixed) consume(solAt(ci)); });
    G.hints += 2; S.stats.hints += 2; sfx.hint(); haptic('word'); say(pick(Art.HINTS), 'wink'); afterHint(falta[0]);
  }
  function afterHint() {
    G.P.words.forEach((w, wi) => { if (wordOk(w)) G.wdone.add(wi); });
    paint(); persist(); save(); if (G.mixed) renderRack();
    if (G.P.words.every(wordOk)) win();
  }
  function hintCheck() {
    if (!spend(1)) return;
    G.checks++; G.hints++; S.stats.hints++;
    G.bad.clear(); let n = 0;
    G.P.words.forEach(w => w.cells.forEach(ci => { const l = letterAt(ci); if (l && l !== solAt(ci) && !G.bad.has(ci)) { G.bad.add(ci); n++; } }));
    sfx.hint(); haptic('tap'); toast(n ? n + (n === 1 ? ' letra incorrecta marcada' : ' letras incorrectas marcadas') : '¡Todo lo escrito es correcto!');
    paint(); persist(); save();
  }
  function showClues() {
    const P = G.P, aw = activeWord();
    const sec = (d, t) => `<h4>${t}</h4>` + P.words.map((w, wi) => w.dir !== d ? '' : `<button data-m="${wi}" class="${G.wdone.has(wi) ? 'dn' : ''} ${w === aw ? 'on' : ''}"><b>${G.mixed ? (Art.emoji(w.ans) || '•') : w.num}</b><span>${esc(w.clue)} <small>(${w.len})</small></span></button>`).join('');
    modal(`<div class="clist">${sec('A', 'Horizontales →')}${sec('D', 'Verticales ↓')}</div><button class="btn alt" data-m="x">Cerrar</button>`, (m) => {
      if (m !== 'x') { const w = P.words[+m]; const ci = w.cells.find(c => !letterAt(c)) ?? w.cells[0]; G.dir = w.dir; G.sel = { r: Math.floor(ci / P.C), c: ci % P.C }; paint(); }
      closeModal();
    });
  }
  function exitGame() {
    if (G && !G.done && Object.values(G.letters.flat()).some(Boolean) && G.kind !== 'custom') toast('Progreso guardado');
    persist(); const g = G; G = null; stopTimer();
    if (g.kind === 'campaign') go('salon', g.si); else if (g.kind === 'custom') go('library'); else go('home');
  }

  /* ====================== MODO MIXTO (pistas en la cuadrícula + fichas) ====================== */
  const shuffleArr = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const shortClue = t => { const w = String(t).replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 3).join(' '); return w.length > 18 ? w.slice(0, 17) + '…' : w; };
  const clueFace = w => { const em = S.settings.pics && Art.emoji(w.ans); return em ? `<span class="ce">${em}</span>` : `<span class="ct2">${esc(shortClue(w.clue))}</span>`; };

  function mixInit() {
    const P = G.P, need = [];
    for (let r = 0; r < P.R; r++) for (let c = 0; c < P.C; c++) if (P.sol[r][c] && !G.letters[r][c]) need.push(P.sol[r][c]);
    G.bag = shuffleArr(need); G.rack = G.bag.splice(0, 7);
  }
  function renderRack() {
    const r = $('#rack'); if (!r) return;
    r.innerHTML = G.rack.map((ch, i) => `<button class="tile" data-t="${i}" aria-label="Ficha ${ch}">${ch}</button>`).join('');
    const n = G.bag.length + G.rack.length, inf = $('#rinfo');
    if (inf) inf.textContent = n ? `Fichas restantes: ${n}` : '¡Todas las fichas colocadas!';
  }
  // saca una letra de la reserva (cuando una pista o la Polilla la coloca)
  function consume(ch) {
    let k = G.rack.indexOf(ch);
    if (k >= 0) { G.rack.splice(k, 1); if (G.bag.length) G.rack.push(G.bag.shift()); return; }
    k = G.bag.indexOf(ch); if (k >= 0) G.bag.splice(k, 1);
  }
  function updateScore() { const a = $('#sc1'), b = $('#sc2'); if (a) a.textContent = G.you; if (b) b.textContent = G.moth; }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function selectWord(wi) {
    const w = G.P.words[wi], ci = w.cells.find(c => !letterAt(c)) ?? w.cells[0];
    G.dir = w.dir; G.sel = { r: Math.floor(ci / G.P.C), c: ci % G.P.C }; paint();
  }

  function renderMixed() {
    const P = G.P, rival = S.settings.rival;
    const cells = Array.from({ length: P.R * P.C }, (_, i) => {
      const r = Math.floor(i / P.C), c = i % P.C;
      if (P.sol[r][c]) return `<div class="cell${G.pre.has(i) ? ' pre' : ''}" data-i="${i}"><span class="ch"></span></div>`;
      const cl = P.clues[i];
      if (cl) {
        const ws = cl.slice().sort((x, y) => P.words[x].dir === 'A' ? -1 : P.words[y].dir === 'A' ? 1 : 0);
        return `<div class="cell k${ws.length > 1 ? ' two' : ''}">${ws.map(wi => `<div class="cl ${P.words[wi].dir}" data-w="${wi}">${clueFace(P.words[wi])}</div>`).join('')}</div>`;
      }
      return '<div class="cell b"></div>';
    }).join('');
    app().innerHTML = `
      <div class="gbar"><div class="gbg">${Art.scene(G.sceneId)}</div><button class="iconbtn gilt" data-act="exit" aria-label="Salir">‹</button>
        <div class="gt">${esc(G.title)}<small>${esc(G.sub)} · Mixto · <span id="tm">0:00</span> · ✒️ <span id="pl">${S.plumas}</span></small></div>
        <button class="iconbtn gilt" data-act="list" aria-label="Pistas">☰</button></div>
      ${rival ? `<div class="duel gilt"><span class="dl">Tú <b id="sc1">${G.you}</b></span><span class="dm">${Art.mascot('idle', 30)}</span><span class="dr"><b id="sc2">${G.moth}</b> Polilla 🦋</span></div>` : ''}
      <div class="gridwrap" id="gw"><div class="grid mix" id="grid" style="grid-template-columns:repeat(${P.C},var(--cell))">${cells}</div></div>
      <div class="cluebar gilt"><button class="ar" data-act="prev" aria-label="Pista anterior">◀</button>
        <div class="pic" id="pic" aria-hidden="true"></div>
        <button class="ct" data-act="flip"><b id="cn"></b><span id="ctx"></span></button>
        <button class="ar" data-act="next" aria-label="Pista siguiente">▶</button></div>
      <div class="tools"><button data-act="hl"><b>✒️ 1</b>Revelar letra</button><button data-act="hw"><b>✒️ 3</b>Revelar palabra</button><button data-act="mix"><b>🔀</b>Mezclar fichas</button></div>
      <div class="rackwrap"><div class="rackinfo" id="rinfo"></div><div class="rack" id="rack"></div></div>`;
    fit(); paint(); renderRack();
    const grid = $('#grid');
    grid.onpointerdown = e => {
      const cl = e.target.closest('.cl[data-w]');
      if (cl) { e.preventDefault(); selectWord(+cl.dataset.w); sfx.tap(); haptic('tap'); return; }
      const c = e.target.closest('.cell[data-i]'); if (!c) return; e.preventDefault();
      const i = +c.dataset.i; selectCell(Math.floor(i / P.C), i % P.C, true); sfx.tap(); haptic('tap');
    };
    // fichas: se tocan (van a la casilla seleccionada) o se arrastran hasta su casilla
    $('#rack').onpointerdown = e => {
      const t = e.target.closest('.tile'); if (!t) return; e.preventDefault(); audio();
      const idx = +t.dataset.t, sx = e.clientX, sy = e.clientY; let ghost = null, moved = false;
      try { t.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      const mv = ev => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { moved = true; ghost = t.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost); t.classList.add('lift'); haptic('tap'); }
        if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = (ev.clientY - 40) + 'px'; }
        if (moved) { const el = document.elementFromPoint(ev.clientX, ev.clientY), c = el && el.closest('.cell[data-i]'); document.querySelectorAll('.cell.drop').forEach(x => x.classList.remove('drop')); if (c && !letterAt(+c.dataset.i)) c.classList.add('drop'); }
      };
      const up = ev => {
        t.removeEventListener('pointermove', mv); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up);
        if (ghost) ghost.remove(); t.classList.remove('lift'); document.querySelectorAll('.cell.drop').forEach(x => x.classList.remove('drop'));
        if (moved) {
          const el = document.elementFromPoint(ev.clientX, ev.clientY), c = el && el.closest('.cell[data-i]');
          if (c) { const i = +c.dataset.i; G.sel = { r: Math.floor(i / P.C), c: i % P.C }; if (G.cw[i][G.dir] == null) G.dir = G.dir === 'A' ? 'D' : 'A'; tryPlace(i, idx); }
        } else tryPlace(G.sel.r * P.C + G.sel.c, idx);
      };
      t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
    };
    app().onclick = e => {
      const a = e.target.closest('[data-act]'); if (!a) return;
      ({ exit: exitGame, list: showClues, prev: () => stepWord(-1), next: () => stepWord(1), flip: flipDir, hl: hintLetter, hw: hintWord, mix: () => { G.rack = shuffleArr(G.rack); renderRack(); sfx.tap(); haptic('tap'); } })[a.dataset.act]();
    };
  }

  function tryPlace(i, ti) {
    if (!G || G.done) return false;
    const P = G.P, ch = G.rack[ti]; if (ch == null) return false;
    const tileEl = document.querySelector(`#rack .tile[data-t="${ti}"]`), cellEl = document.querySelector(`#grid .cell[data-i="${i}"]`);
    if (letterAt(i)) { shake(cellEl); sfx.err(); toast('Esa casilla ya está llena'); return false; }
    if (solAt(i) !== ch) {
      G.errors++; sfx.err(); haptic('tap'); shake(tileEl); shake(cellEl); say(pick(Art.OOPS), 'sad'); paint(); persist(); return false;
    }
    G.letters[Math.floor(i / P.C)][i % P.C] = ch; G.you++;
    G.rack.splice(ti, 1); if (G.bag.length) G.rack.push(G.bag.shift());
    popCell(i); sfx.tap(); haptic('tap');
    const wasDone = new Set(G.wdone);
    Object.values(G.cw[i]).forEach(wi => { if (wordOk(P.words[wi])) G.wdone.add(wi); });
    const newly = [...G.wdone].filter(x => !wasDone.has(x));
    if (newly.length) { sfx.word(); haptic('word'); }
    // avanza: siguiente hueco de la palabra, o la siguiente palabra pendiente
    G.sel = { r: Math.floor(i / P.C), c: i % P.C };
    const aw = activeWord();
    let nxt = aw.cells.find(c => !letterAt(c));
    if (nxt == null) {
      const ws = P.words, st = ws.indexOf(aw);
      for (let s = 1; s <= ws.length; s++) { const w = ws[(st + s) % ws.length], ci = w.cells.find(c => !letterAt(c)); if (ci != null) { G.dir = w.dir; nxt = ci; break; } }
    }
    if (nxt != null) G.sel = { r: Math.floor(nxt / P.C), c: nxt % P.C };
    paint(); renderRack(); updateScore(); persist();
    newly.forEach(celebrate);
    if (P.words.every(wordOk)) win();
    return true;
  }

  // la Polilla Gris rellena una letra por su cuenta (rival del duelo)
  function mothMove() {
    if (!G || G.done || !$('#modal').hidden || !$('#story').hidden) return;
    const P = G.P, sel = G.sel.r * P.C + G.sel.c, empty = [];
    for (let r = 0; r < P.R; r++) for (let c = 0; c < P.C; c++) { const i = r * P.C + c; if (P.sol[r][c] && !G.letters[r][c] && i !== sel) empty.push(i); }
    if (empty.length <= 3) return;                                  // nunca termina ella el crucigrama
    const i = empty[Math.floor(Math.random() * empty.length)], ch = solAt(i);
    G.letters[Math.floor(i / P.C)][i % P.C] = ch; G.mothSet.add(i); G.moth++; consume(ch);
    Object.values(G.cw[i]).forEach(wi => { if (wordOk(P.words[wi])) G.wdone.add(wi); });
    const el = document.querySelector(`#grid .cell[data-i="${i}"]`); if (el) { sparks(el); popCell(i); }
    tone(330, 0, 0.12, 'sine', 0.05); tone(247, 0.08, 0.16, 'sine', 0.04);
    if (G.moth === 1 || G.moth % 6 === 0) say(pick(['¡Fsss! Me llevé una letra', 'La Polilla va por delante…', '¡Ey, esa letra era mía!']), 'wow');
    paint(); renderRack(); updateScore(); persist();
  }

  /* ====================== victoria ====================== */
  function win() {
    G.done = true; stopTimer();
    const g = G, nw = g.P.words.length;
    const pen = g.hints + Math.floor((g.errors || 0) / 2);
    const stars = pen === 0 ? 3 : pen <= 2 ? 2 : 1;
    const rival = g.mixed && S.settings.rival, duelWon = rival && g.you > g.moth;
    const before = rankInfo(S.xp).i;
    const fast = g.elapsed <= nw * 14;
    let xp, pl, first = true;
    if (g.kind === 'campaign') {
      const old = S.stars[g.id] || 0; first = !old;
      xp = 15 + nw * 4 + stars * 10 + (fast ? 10 : 0);
      if (!first) xp = stars > old ? Math.round(xp * 0.4) : Math.round(xp * 0.15);
      pl = first ? 3 + stars : (stars > old ? 2 : 1);
      if (stars > old) { if (stars === 3) S.stats.perfect++; S.stars[g.id] = stars; }
    } else if (g.kind === 'daily') {
      first = !g.practice;
      xp = first ? 25 + 15 + nw * 3 + stars * 8 : 5; pl = first ? 5 + stars : 1;
      if (first) { S.dailyDone[g.dkey] = true; S.stats.daily++; if (stars === 3) S.stats.perfect++; }
    } else { xp = 8 + nw * 2; pl = 2; S.stats.custom++; }
    if (duelWon) { xp += 10; S.stats.duels++; }
    if (g.mixed) S.stats.mixed++;
    S.xp += xp; S.plumas += pl;
    S.stats.done++; S.stats.words += nw; if (g.lang === 'la' && g.kind !== 'custom') S.stats.wordsLa += nw; if (g.lang === 'cg' && g.kind !== 'custom') S.stats.wordsCg += nw;
    if (fast && nw >= 8) S.stats.fast++;
    // racha de días
    const t = today();
    if (S.streak.last !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      S.streak.n = S.streak.last === ys ? S.streak.n + 1 : 1; S.streak.last = t;
    }
    delete S.saves[g.id];
    const nuevos = checkAch(), after = rankInfo(S.xp).i; save();
    sfx.win(); haptic('win'); confetti();
    const nl = g.kind === 'campaign' ? (g.li + 1 < LVLS ? { si: g.si, li: g.li + 1 } : null) : null;
    $('#modal').dataset.lock = '1';
    modal(`
      <div class="whead">${Art.scene(g.sceneId)}<div class="wm">${Art.mascot('cheer', 104)}</div></div><h3>${stars === 3 ? '¡Magnifique!' : '¡Bien hecho!'}</h3>
      <p class="muted">${esc(g.title)} · ${esc(g.sub)} · ${Math.floor(g.elapsed / 60)}:${String(g.elapsed % 60).padStart(2, '0')}</p>
      ${g.kind !== 'custom' ? `<div class="stars">${[1, 2, 3].map(n => `<span class="${n <= stars ? '' : 'off'}">★</span>`).join('')}</div>` : ''}
      ${rival ? `<div class="duelres ${duelWon ? 'w' : ''}">${duelWon ? '🏆 ¡Ganaste el duelo!' : '🦋 La Polilla ganó esta vez'} · Tú ${g.you} — ${g.moth} Polilla</div>` : ''}
      <div class="reward"><span class="pill">+${xp} XP</span><span class="pill">+${pl} ✒️</span>${fast ? '<span class="pill">⚡ rápido</span>' : ''}</div>
      ${!first && g.kind !== 'custom' ? '<p class="muted">Repetición: ganas menos XP. Mejora tus estrellas para más.</p>' : ''}
      ${after > before ? `<div class="rankup">🎉 ¡Subes a nivel ${after + 1}!<br>${esc(RANKS[after])}</div>` : ''}
      ${nuevos.map(a => `<div class="achnew"><span class="i">${a.i}</span><div><b class="disp">Logro: ${esc(a.n)}</b><br><span class="muted">${esc(a.d)} · +5 ✒️</span></div></div>`).join('')}
      ${nl ? '<button class="btn" data-m="next">Siguiente nivel ›</button>' : ''}
      ${g.kind === 'custom' ? '<button class="btn" data-m="again">Generar otro</button>' : ''}
      <button class="btn alt" data-m="back">${g.kind === 'campaign' ? 'Volver al salón' : 'Volver'}</button>`, (m) => {
      closeModal(); G = null;
      if (after > before) sfx.up();
      const proceed = () => {
        if (m === 'next') playLevel(g.lang, nl.si, nl.li);
        else if (m === 'again') playCustom();
        else if (g.kind === 'campaign') go('salon', g.si); else if (g.kind === 'custom') go('library'); else go('home');
      };
      afterCampaignLevel(g, proceed);   // escenas de la historia (giro, final de capítulo, epílogo)
    });
    if (after > before) setTimeout(sfx.up, 700);
  }
  /* ====================== HISTORIA ====================== */
  const fill = t => t.replace(/\{n\}/g, S.name || 'lector').replace(/\{yo\}/g, S.fav ? S.fav + ', el Libro Vivo de esta biblioteca' : 'el Libro Vivo de esta biblioteca');
  const relicCount = lang => !Story[lang] ? 0 : DATA[lang].filter((_, i) => S.story.relics[lang + '-' + i]).length;
  // escenas disponibles (cada una con su clave para recordar si ya se vio)
  const sProlog = lang => ({ key: lang + ':p', lang, kicker: Story[lang].title, sceneId: lang === 'es' ? 'es2' : 'la1', lines: Story[lang].prologue, card: { t: 'Prólogo', sub: Story[lang].title } });
  const sIntro = (lang, si) => ({ key: `${lang}:c${si}:intro`, lang, si, kicker: `Capítulo ${si + 1} · ${DATA[lang][si].fr}`, sceneId: DATA[lang][si].id, lines: Story[lang].chapters[si].intro, card: { t: 'Capítulo ' + (si + 1), sub: DATA[lang][si].fr } });
  const sMid = (lang, si) => ({ key: `${lang}:c${si}:mid`, lang, si, kicker: `Capítulo ${si + 1} · ${DATA[lang][si].fr}`, sceneId: DATA[lang][si].id, lines: Story[lang].chapters[si].mid });
  const sOutro = (lang, si) => ({ key: `${lang}:c${si}:outro`, lang, si, kicker: `Capítulo ${si + 1} · ${DATA[lang][si].fr}`, sceneId: DATA[lang][si].id, lines: Story[lang].chapters[si].outro, relic: Story[lang].chapters[si].relic });
  const sEpilog = lang => ({ key: lang + ':e', lang, epilogue: true, kicker: Story[lang].title, sceneId: lang === 'es' ? 'es1' : 'la5', lines: Story[lang].epilogue, card: { t: 'Epílogo', sub: Story[lang].title } });
  function sceneByKey(key) {
    const [lang, a, b] = key.split(':');
    if (a === 'p') return sProlog(lang); if (a === 'e') return sEpilog(lang);
    const si = +a.slice(1); return b === 'intro' ? sIntro(lang, si) : b === 'mid' ? sMid(lang, si) : sOutro(lang, si);
  }
  function runScenes(list, done, force) {
    list = list.filter(s => force || !S.story.seen[s.key]);
    const next = () => { const s = list.shift(); if (!s) { done && done(); return; } playScene(s, next, force); };
    next();
  }
  function playScene(s, cb, force) {
    const el = $('#story'); el.hidden = false; stopTimer();
    const steps = [];
    if (s.card) steps.push({ w: 't', t: s.card.t, sub: s.card.sub });
    s.lines.forEach(l => steps.push(l));
    if (s.relic) steps.push({ w: 'r' });
    if (!force) { S.story.seen[s.key] = true; save(); }
    let i = -1, tm = null, mode = 'wait', node = null, full = '';
    el.innerHTML = `<div class="st-bg">${Art.scene(s.sceneId)}</div><div class="st-top"><span class="st-kick">${esc(s.kicker)}</span><button class="st-skip" data-sk>Saltar ⏭</button></div><div class="st-stage" id="stg"></div><div id="stb" style="display:contents"></div>`;
    const finish = () => {
      clearTimeout(tm); el.hidden = true; el.innerHTML = ''; el.onclick = null;
      const nw = checkAch(); save(); if (nw.length) { toast('🏅 Logro: ' + nw.map(a => a.n).join(', ')); sfx.up(); }
      cb && cb();
    };
    const typeText = txt => {
      let k = 0; full = txt; mode = 'type';
      const tick = () => {
        k++; node.textContent = txt.slice(0, k); if (k % 3 === 0) sfx.type();
        if (k >= txt.length) { mode = 'wait'; const nx = $('#stn'); if (nx) nx.style.visibility = 'visible'; return; }
        tm = setTimeout(tick, 22);
      };
      tick();
    };
    const step = () => {
      clearTimeout(tm); i++; if (i >= steps.length) return finish();
      const l = steps[i], stg = $('#stg'), stb = $('#stb');
      if (l.w === 't') {
        stg.innerHTML = ''; stb.innerHTML = `<div class="st-card"><small>${esc(l.t)}</small><h2>${esc(l.sub)}</h2><i></i></div>`;
        mode = 'card'; tm = setTimeout(step, 2600); return;
      }
      if (l.w === 'r') {
        const key = s.lang + '-' + s.si, had = !!S.story.relics[key], R = s.relic;
        if (!force && !had) { S.story.relics[key] = true; S.plumas += 10; save(); }
        stg.innerHTML = ''; confetti(); sfx.up(); haptic('win');
        stb.innerHTML = `<div class="st-relic gilt"><div class="rk">${had && force ? 'Reliquia' : '¡Reliquia conseguida!'}</div><div class="re">${R.e}</div><h3>${esc(R.name)}</h3><p class="rd">${esc(R.desc)}</p>
          ${R.phrase ? `<div class="rp">«${esc(R.phrase)}»<small>${esc(R.trans)}</small></div>` : ''}
          ${!force && !had ? '<div class="reward"><span class="pill">+10 ✒️</span></div>' : ''}<button class="btn" data-sk>Guardar en mi colección</button></div>`;
        mode = 'relic'; return;
      }
      const actor = l.w === 'm' ? `<div class="st-actor">${Art.mascot(l.mood || 'idle', 168)}</div>`
        : l.w === 'p' ? `<div class="st-actor p ${s.epilogue ? 'gold' : ''}">🦋</div>` : l.w === 'c' ? '<div class="st-actor c">📜</div>' : '';
      const who = { m: 'Libro Vivo', p: 'Polilla Gris', c: 'Códice Vetus' }[l.w];
      stg.innerHTML = actor;
      stb.innerHTML = `<div class="st-box gilt">${who ? `<span class="st-who">${who}</span>` : ''}<div class="st-txt ${l.w}" id="stt"></div><span class="st-next" id="stn" style="visibility:hidden">▾</span></div>`;
      node = $('#stt'); if (l.w === 'm' && (l.mood === 'cheer' || l.mood === 'happy')) haptic('tap');
      typeText(fill(l.t));
    };
    el.onclick = e => {
      if (e.target.closest('[data-sk]')) {
        if (mode === 'relic') { finish(); return; }
        clearTimeout(tm); if (s.relic) { i = steps.length - 2; step(); } else finish(); return;
      }
      if (mode === 'relic') return;
      if (mode === 'type') { clearTimeout(tm); node.textContent = full; mode = 'wait'; const nx = $('#stn'); if (nx) nx.style.visibility = 'visible'; return; }
      sfx.tap(); step();
    };
    step();
  }
  // disparadores
  const introScenes = (lang, si) => !storyOn(lang) ? [] : [sProlog(lang), sIntro(lang, si)].filter(s => !S.story.seen[s.key]);
  function afterCampaignLevel(g, proceed) {
    const sc = [];
    if (g.kind === 'campaign' && !g.mixed && Story[g.lang]) {
      if (g.li === (LVLS >> 1) - 1) sc.push(sMid(g.lang, g.si));
      if (g.li === LVLS - 1) sc.push(sOutro(g.lang, g.si));
    }
    runScenes(sc, () => {
      const ep = (!g.mixed && Story[g.lang] && relicCount(g.lang) >= DATA[g.lang].length) ? [sEpilog(g.lang)] : [];
      runScenes(ep, proceed);
    });
  }

  /* ---- Diario del Libro ---- */
  function diary() {
    const lang = Story[S.lang] ? S.lang : 'es', T = Story[lang], seen = S.story.seen, rel = relicCount(lang);
    const btn = (key, label) => `<button data-sc="${key}" ${seen[key] ? '' : 'disabled'}>${label}</button>`;
    app().innerHTML = back('home', '', 'Diario del Libro', esc(T.title)) + `<div class="scroll">
      <div class="langsw">${['es', 'la'].map(l => `<button data-lang="${l}" class="${l === lang ? 'on' : ''}">${l === 'es' ? 'Letras Perdidas' : 'Códice'}</button>`).join('')}</div>
      <p class="dsum" style="margin-top:12px">${esc(T.sub)}.</p>
      <div class="relics">${T.chapters.map((c, i) => `<div class="rs gilt ${S.story.relics[lang + '-' + i] ? '' : 'off'}" title="${esc(c.relic.name)}">${S.story.relics[lang + '-' + i] ? c.relic.e : '❔'}</div>`).join('')}</div>
      <div class="muted" style="text-align:center;margin:-6px 0 12px">${rel} de ${T.chapters.length} Reliquias</div>
      <div class="drow gilt"><div class="dh"><span class="re">📖</span><b>Prólogo</b></div><div class="dbtns">${btn(lang + ':p', 'Releer')}</div></div>
      ${T.chapters.map((c, i) => `<div class="drow gilt"><div class="dh"><span class="re ${S.story.relics[lang + '-' + i] ? '' : 'off'}">${c.relic.e}</span><b>Cap. ${i + 1} · ${esc(DATA[lang][i].fr)}</b></div>
        <div class="dbtns">${btn(`${lang}:c${i}:intro`, 'Inicio')}${btn(`${lang}:c${i}:mid`, 'Giro')}${btn(`${lang}:c${i}:outro`, 'Final')}</div>
        ${S.story.relics[lang + '-' + i] && c.relic.phrase ? `<div class="muted" style="margin-top:8px">«${esc(c.relic.phrase)}» — ${esc(c.relic.trans)}</div>` : ''}</div>`).join('')}
      <div class="drow gilt"><div class="dh"><span class="re">🌟</span><b>Epílogo</b></div><div class="dbtns">${btn(lang + ':e', 'Releer')}</div></div></div>`;
    app().onclick = e => {
      const lb = e.target.closest('[data-lang]');
      if (lb) { S.lang = lb.dataset.lang; save(); sfx.tap(); diary(); return; }
      const b = e.target.closest('[data-sc]'); if (!b || b.disabled) return;
      sfx.tap(); runScenes([sceneByKey(b.dataset.sc)], null, true);
    };
  }

  /* ====================== MI BIBLIOTECA ====================== */
  const STOP = new Set(['DEL', 'LOS', 'LAS', 'UNA', 'UNOS', 'UNAS', 'CON', 'POR', 'PARA', 'THE', 'AND', 'DES', 'LES', 'SOBRE', 'ENTRE', 'ESTE', 'ESTA', 'COMO', 'DESDE']);
  function parseBooks(txt) {
    const out = [];
    const add = (a, c) => { a = Gen.norm(a); if (a.length >= 3 && a.length <= 11 && c) out.push({ a, c: c.trim() }); };
    const fromBook = (title, author) => {
      title = String(title || '').trim(); author = String(author || '').trim(); if (!title) return;
      if (author) {
        const last = author.replace(/\b(jr|sr)\.?$/i, '').trim().split(/\s+/).pop();
        if (Gen.norm(last).length >= 4 && !Gen.norm(title).includes(Gen.norm(last))) add(last, 'Apellido de quien escribió «' + title + '»');
      }
      const ws = title.split(/[\s,.:;¿?¡!«»"'()\-–—]+/).filter(Boolean);
      const cands = ws.map((w, i) => ({ w, i, n: Gen.norm(w) })).filter(x => x.n.length >= 5 && !STOP.has(x.n)).sort((p, q) => q.n.length - p.n.length);
      if (cands.length) {
        const x = cands[0], masked = ws.map((w, i) => i === x.i ? '_'.repeat(x.n.length) : w).join(' ');
        add(x.n, 'Falta en el título «' + masked + '»' + (author ? ' de ' + author : ''));
      }
    };
    const walk = o => {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === 'object') {
        const t = o.title || o.titulo || o.título || o.name || o.nombre, a = o.author || o.autor || (Array.isArray(o.authors) ? o.authors[0] : o.authors);
        if (typeof t === 'string') fromBook(t, typeof a === 'string' ? a : (a && a.name) || '');
        else Object.values(o).forEach(walk);
      }
    };
    let json = null; try { json = JSON.parse(txt); } catch (e) { /* no es JSON */ }
    if (json) walk(json);
    else txt.split(/\r?\n/).forEach(line => {
      line = line.trim(); if (!line) return;
      if (line.includes(';')) { const [a, ...c] = line.split(';'); add(a, c.join(';')); }
      else { const m = line.split(/\s*[|\t]\s*|\s+[-–—]\s+/); fromBook(m[0], m[1]); }
    });
    const seen = new Set(); return out.filter(x => !seen.has(x.a) && seen.add(x.a)).slice(0, 300);
  }
  function library() {
    app().innerHTML = back('home', '', 'Mi biblioteca', S.library.length + ' palabras guardadas') + `<div class="scroll help">
      <div class="mrow" style="margin-bottom:6px">${Art.mascot('happy', 80)}<div class="sbub in" style="margin-bottom:18px">Pega tus libros y armo crucigramas con sus autores y títulos.</div></div>
      <p><b>Formatos aceptados</b> (uno por línea):<br>• <i>Título | Autor</i><br>• <i>PALABRA ; tu propia pista</i><br>• o un archivo .json con libros (title / author)</p>
      <textarea class="field" id="lib" placeholder="Cien años de soledad | Gabriel García Márquez&#10;El Aleph | Jorge Luis Borges&#10;LUNA ; Satélite de la Tierra"></textarea>
      <input type="file" id="file" accept=".json,.txt,.csv,text/plain,application/json" style="display:none">
      <button class="btn alt" id="pick">📂 Elegir archivo…</button>
      <button class="btn" id="addb">Añadir a mi biblioteca</button>
      <button class="btn" id="gen" ${S.library.length < 6 ? 'disabled style="opacity:.5"' : ''}>✨ Generar crucigrama (${Math.min(12, S.library.length)} palabras)</button>
      ${S.library.length ? '<button class="btn alt" id="clr">Vaciar mi biblioteca</button>' : ''}
      <p class="muted" style="text-align:center">Necesitas al menos 6 palabras. Tus datos se quedan solo en este iPhone.</p></div>`;
    const add = txt => {
      const items = parseBooks(txt); if (!items.length) { toast('No encontré libros o palabras en ese texto'); return; }
      const have = new Set(S.library.map(x => x.a)); let n = 0;
      items.forEach(x => { if (!have.has(x.a)) { S.library.push(x); have.add(x.a); n++; } });
      S.library = S.library.slice(0, 400); save(); toast(n + ' palabras nuevas'); sfx.hint(); haptic('word'); library();
    };
    $('#addb').onclick = () => add($('#lib').value);
    $('#pick').onclick = () => $('#file').click();
    $('#file').onchange = e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => add(String(rd.result)); rd.readAsText(f); };
    $('#gen').onclick = () => { if (S.library.length < 6) { toast('Añade al menos 6 palabras'); return; } playCustom(); };
    const clr = $('#clr'); if (clr) clr.onclick = () => { $('#modal').dataset.lock = '1'; modal('<h3>¿Vaciar tu biblioteca?</h3><p>Se borrarán las palabras guardadas.</p><button class="btn danger" data-m="y">Vaciar</button><button class="btn alt" data-m="n">Cancelar</button>', m => { if (m === 'y') { S.library = []; save(); } closeModal(); library(); }); };
  }

  /* ====================== LOGROS ====================== */
  function achievements() {
    app().innerHTML = back('home', '', 'Logros', Object.keys(S.ach).length + ' de ' + ACH.length) + `<div class="scroll"><div class="achgrid">` +
      ACH.map(a => `<div class="ach gilt ${S.ach[a.id] ? '' : 'lock'}"><span class="i">${a.i}</span><div><b>${esc(a.n)}</b><span>${esc(a.d)}</span></div></div>`).join('') +
      `</div></div>`;
    app().onclick = null;
  }

  /* ====================== AJUSTES ====================== */
  function settings() {
    const tg = (k, label) => `<div class="set gilt"><b>${label}</b><button class="tog ${S.settings[k] ? 'on' : ''}" data-t="${k}" aria-label="${label}"><i></i></button></div>`;
    app().innerHTML = back('home', '', 'Ajustes') + `<div class="scroll">
      ${tg('sound', '🔔 Sonido')}${tg('haptic', '📳 Vibración / háptica')}${tg('pics', '🖼️ Imágenes en las pistas')}${tg('rival', '🦋 Rival en el modo Mixto')}
      <div class="set gilt" style="display:block"><b style="display:block;margin-bottom:8px">Tu nombre</b><input class="field" id="nm2" maxlength="24" value="${esc(S.name)}" placeholder="Tu nombre o apodo"></div>
      <div class="set gilt" style="display:block"><b style="display:block;margin-bottom:8px">Tu libro favorito (el Libro Vivo)</b><input class="field" id="fav2" maxlength="40" value="${esc(S.fav)}" placeholder="Ej.: El Principito"></div>
      <button class="btn alt" data-go="help">❓ Cómo jugar</button>
      <button class="btn danger" id="rst">Borrar todo mi progreso</button>
      <p class="muted" style="text-align:center;margin-top:14px">Cruciverbum Enchanté v${VERSION}<br>Funciona sin internet · datos solo en este dispositivo</p></div>`;
    app().onclick = e => {
      const t = e.target.closest('[data-t]');
      if (t) { S.settings[t.dataset.t] = !S.settings[t.dataset.t]; save(); t.classList.toggle('on'); sfx.tap(); haptic('tap'); }
    };
    $('#nm2').oninput = e => { S.name = e.target.value.slice(0, 24); save(); };
    $('#fav2').oninput = e => { S.fav = e.target.value.slice(0, 40); save(); };
    $('#rst').onclick = () => { $('#modal').dataset.lock = '1'; modal('<h3>¿Borrar todo?</h3><p>Perderás niveles, estrellas, logros y tu biblioteca. No se puede deshacer.</p><button class="btn danger" data-m="y">Sí, borrar</button><button class="btn alt" data-m="n">Cancelar</button>', m => { if (m === 'y') { S = DEF(); save(); } closeModal(); go('home'); }); };
  }
  function help() {
    app().innerHTML = back('settings', '', 'Cómo jugar') + `<div class="scroll help">
      <p><b>Resolver.</b> Toca una casilla y escribe con el teclado de abajo. Toca otra vez la misma casilla (o ⇄) para cambiar entre horizontal → y vertical ↓. Las flechas ◀ ▶ saltan de pista en pista.</p>
      <p><b>Modo Mixto.</b> Las pistas están dentro de la cuadrícula (con una imagen y una flecha que indica hacia dónde se escribe). Abajo tienes <i>fichas</i> de letras: arrástralas a su casilla o selecciona la casilla y toca la ficha. Una ficha equivocada cuenta como error. Si el rival está activo, la Polilla Gris también rellena letras y se compite por quién pone más.</p>
      <p><b>Cultura.</b> Un tercer modo con geografía, ciencia, historia, arte, deporte y vida cotidiana, en español.</p>
      <p><b>Idiomas.</b> En <i>Español</i> las respuestas son palabras en español. En <i>Latina</i> la pista va en español y la respuesta en latín: «Libro» → LIBER.</p>
      <p><b>Estrellas.</b> Sin pistas ganas ★★★, con 1–2 pistas ★★, con más ★. Cada ★ abre salones nuevos.</p>
      <p><b>Plumas ✒️.</b> Las ganas completando crucigramas y logros; las gastas en revelar una letra (1), una palabra (3) o revisar errores (1).</p>
      <p><b>Nivel de lector.</b> Cada crucigrama da XP: subes de <i>Aprendiz</i> hasta <i>Gran Bibliotecario de Versalles</i>.</p>
      <p><b>Diario.</b> Un crucigrama nuevo cada día, igual para todos. Jugar a diario crea tu racha 🔥.</p>
      <p><b>Instalar en el iPhone.</b> En Safari: Compartir → «Añadir a pantalla de inicio». Después funciona sin internet.</p></div>`;
    app().onclick = null;
  }

  /* ====================== arranque ====================== */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) persist(); });
  window.addEventListener('pagehide', () => persist());
  document.addEventListener('gesturestart', e => e.preventDefault());
  motes();
  window.__cruci = { get S() { return S; }, get G() { return G; }, key, go, playLevel, win, DATA, runScenes, sceneByKey, mothMove };   // para pruebas
  go('home');
})();
