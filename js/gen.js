/* Generador de crucigramas: determinista (misma semilla = mismo crucigrama). */
(function (root) {
  'use strict';

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function norm(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
  }
  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // rejilla dispersa: Map "r,c" -> { ch, dirs }  (dirs: bit0 = horizontal, bit1 = vertical)
  function bbox(g, extra) {
    let r0 = 1e9, r1 = -1e9, c0 = 1e9, c1 = -1e9;
    const pts = [];
    g.forEach((v, k) => { const [r, c] = k.split(',').map(Number); pts.push([r, c]); });
    if (extra) extra.forEach(p => pts.push(p));
    for (const [r, c] of pts) { if (r < r0) r0 = r; if (r > r1) r1 = r; if (c < c0) c0 = c; if (c > c1) c1 = c; }
    return { r0, r1, c0, c1, h: r1 - r0 + 1, w: c1 - c0 + 1 };
  }

  function canPlace(g, word, r0, c0, dir, maxDim) {
    const dr = dir === 1 ? 1 : 0, dc = dir === 1 ? 0 : 1;
    const pr = dc, pc = dr; // perpendicular
    const L = word.length;
    if (g.has((r0 - dr) + ',' + (c0 - dc))) return -1;
    if (g.has((r0 + L * dr) + ',' + (c0 + L * dc))) return -1;
    let cross = 0;
    const pts = [];
    for (let i = 0; i < L; i++) {
      const r = r0 + i * dr, c = c0 + i * dc;
      pts.push([r, c]);
      const cell = g.get(r + ',' + c);
      if (cell) {
        if (cell.ch !== word[i]) return -1;
        if (cell.dirs & (1 << dir)) return -1;
        cross++;
      } else {
        if (g.has((r + pr) + ',' + (c + pc)) || g.has((r - pr) + ',' + (c - pc))) return -1;
      }
    }
    if (cross === 0) return -1;
    if (cross === L) return -1;
    const b = bbox(g, pts);
    if (b.h > maxDim || b.w > maxDim) return -1;
    return cross;
  }

  function put(g, word, r0, c0, dir) {
    const dr = dir === 1 ? 1 : 0, dc = dir === 1 ? 0 : 1;
    for (let i = 0; i < word.length; i++) {
      const k = (r0 + i * dr) + ',' + (c0 + i * dc);
      const cell = g.get(k);
      if (cell) cell.dirs |= (1 << dir); else g.set(k, { ch: word[i], dirs: 1 << dir });
    }
  }

  function attempt(entries, rnd, maxDim) {
    const order = entries.slice().sort((a, b) => (b.a.length + rnd() * 3) - (a.a.length + rnd() * 3));
    const g = new Map();
    const placed = [];
    const first = order[0];
    put(g, first.a, 0, 0, 0);
    placed.push({ e: first, r: 0, c: 0, dir: 0 });
    let pending = order.slice(1);
    for (let pass = 0; pass < 2; pass++) {
      const failed = [];
      for (const e of pending) {
        let best = null, bestScore = -1;
        g.forEach((cell, k) => {
          const [r, c] = k.split(',').map(Number);
          for (let i = 0; i < e.a.length; i++) {
            if (e.a[i] !== cell.ch) continue;
            for (let dir = 0; dir < 2; dir++) {
              if (cell.dirs & (1 << dir)) continue;
              const r0 = r - (dir === 1 ? i : 0), c0 = c - (dir === 1 ? 0 : i);
              const cross = canPlace(g, e.a, r0, c0, dir, maxDim);
              if (cross < 0) continue;
              const sc = cross + rnd() * 0.9;
              if (sc > bestScore) { bestScore = sc; best = { r: r0, c: c0, dir }; }
            }
          }
        });
        if (best) { put(g, e.a, best.r, best.c, best.dir); placed.push({ e, r: best.r, c: best.c, dir: best.dir }); }
        else failed.push(e);
      }
      pending = failed;
      if (!pending.length) break;
    }
    const b = bbox(g);
    let crossings = 0;
    g.forEach(v => { if (v.dirs === 3) crossings++; });
    return { placed, b, crossings };
  }

  /** pool: [{a, c}], n: palabras deseadas, seed: string|number, maxDim: lado máximo */
  function build(pool, n, seed, maxDim) {
    const rnd = mulberry32(typeof seed === 'number' ? seed : hashStr(String(seed)));
    maxDim = maxDim || 13;
    const seen = new Set();
    const clean = [];
    for (const p of pool) {
      const a = norm(p.a);
      if (a.length < 3 || a.length > maxDim - 1 || seen.has(a)) continue;
      seen.add(a); clean.push({ a, c: p.c });
    }
    const take = Math.min(clean.length, n + 2);
    if (take < 2) return null;
    let best = null;
    for (let k = 0; k < 70; k++) {
      const subset = shuffle(clean, rnd).slice(0, take);
      const res = attempt(subset, rnd, maxDim);
      const score = res.placed.length * 1000 - res.b.h * res.b.w + res.crossings * 3;
      if (!best || score > best.score) best = { score, res };
    }
    return toPuzzle(best.res);
  }

  function toPuzzle(res) {
    const { placed, b } = res;
    const R = b.h, C = b.w;
    const sol = Array.from({ length: R }, () => Array(C).fill(null));
    const words = placed.map(p => ({
      dir: p.dir === 0 ? 'A' : 'D', r: p.r - b.r0, c: p.c - b.c0, ans: p.e.a, clue: p.e.c, len: p.e.a.length
    }));
    for (const w of words) {
      for (let i = 0; i < w.len; i++) {
        const r = w.r + (w.dir === 'D' ? i : 0), c = w.c + (w.dir === 'A' ? i : 0);
        sol[r][c] = w.ans[i];
      }
    }
    // numeración clásica: por filas, izquierda a derecha
    const starts = new Map();
    let num = 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (words.some(w => w.r === r && w.c === c)) { num++; starts.set(r + ',' + c, num); }
    }
    words.forEach(w => { w.num = starts.get(w.r + ',' + w.c); });
    words.sort((x, y) => (x.dir === y.dir ? x.num - y.num : (x.dir === 'A' ? -1 : 1)));
    return { R, C, sol, words };
  }

  /** dificultad por salón (si) y nivel (li), ambos desde 0: 20 niveles por salón */
  function levelParams(si, li) {
    const n = Math.min(15, 6 + Math.floor(li * 0.45) + (si >> 1));
    const dim = n <= 7 ? 10 : n <= 10 ? 11 : n <= 12 ? 12 : 13;
    return { n, dim };
  }

  /** Convierte un crucigrama clásico en uno MIXTO (autodefinido): las pistas viven en casillas
   *  dentro de la cuadrícula (a la izquierda o encima de cada palabra) y se rellena con fichas. */
  function toMixed(P, seed, ratio) {
    const rnd = mulberry32(hashStr('mx' + seed));
    const R = P.R + 1, C = P.C + 1;
    const sol = Array.from({ length: R }, () => Array(C).fill(null));
    for (let r = 0; r < P.R; r++) for (let c = 0; c < P.C; c++) sol[r + 1][c + 1] = P.sol[r][c];
    const words = P.words.map(w => Object.assign({}, w, { r: w.r + 1, c: w.c + 1 }));
    const clues = {};
    words.forEach((w, wi) => {
      const cr = w.dir === 'A' ? w.r : w.r - 1, cc = w.dir === 'A' ? w.c - 1 : w.c;
      (clues[cr * C + cc] = clues[cr * C + cc] || []).push(wi); w.cr = cr; w.cc = cc;
    });
    const cnt = {};
    words.forEach(w => { for (let i = 0; i < w.len; i++) { const k = (w.r + (w.dir === 'D' ? i : 0)) * C + w.c + (w.dir === 'A' ? i : 0); cnt[k] = (cnt[k] || 0) + 1; } });
    const cells = Object.keys(cnt).map(Number);
    const inter = shuffle(cells.filter(k => cnt[k] > 1), rnd), rest = shuffle(cells.filter(k => cnt[k] === 1), rnd);
    const pre = inter.concat(rest).slice(0, Math.round(cells.length * ratio));
    return { R, C, sol, words, clues, pre, mixed: true };
  }

  const api = { build, norm, hashStr, mulberry32, levelParams, toMixed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CruciGen = api;
})(typeof window !== 'undefined' ? window : globalThis);
