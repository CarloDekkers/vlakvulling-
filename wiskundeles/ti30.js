/* ================= rekenmachine TI-30XS MultiView (nagebouwd) =================
   Zelfde opbouw als de grafische rekenmachine: links het toetsenbord, rechts (of boven) het scherm.
   MathPrint: breuken, wortels en machten zoals in het boek; uitkomsten exact (breuk, wortel, π) of decimaal (◂▸).
   Toetsen en menu's zoals op het apparaat (Engelstalig, zoals de echte). */
(function () {
'use strict';
const OPSLAG = 'wiskundeles-ti30';
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------- toetsen: [id, opschrift, 2nd-functie (groen), soort] ---------- */
const RIJEN = [
  [['2nd', '2nd', '', 'k2nd'], ['mode', 'mode', 'quit'], ['del', 'delete', 'insert'], null, null],
  [['log', 'log', '10<sup>x</sup>'], ['prb', 'prb', 'angle'], ['data', 'data', 'stat'], null, null],
  [['ln', 'ln', 'e<sup>x</sup>'], ['nd', '<span class="tbr"><i>n</i><i>d</i></span>', 'U<span class="tbr k"><i>n</i><i>d</i></span>'], ['e10', '×10<sup><i>n</i></sup>', '<span class="tbr k"><i>n</i><i>d</i></span>◂▸U<span class="tbr k"><i>n</i><i>d</i></span>'], ['table', 'table', 'f◂▸d'], ['clear', 'clear', '']],
  [['pi', '<i>π</i>', 'hyp'], ['sin', 'sin', 'sin<sup>-1</sup>'], ['cos', 'cos', 'cos<sup>-1</sup>'], ['tan', 'tan', 'tan<sup>-1</sup>'], ['div', '÷', 'K', 'op']],
  [['pow', '^', '<i>x</i>√‾'], ['inv', '<i>x</i><sup>-1</sup>', ''], ['lp', '(', '%'], ['rp', ')', '▸%'], ['mul', '×', '', 'op']],
  [['sq', '<i>x</i><sup>2</sup>', '√‾'], ['7', '7', '', 'cijfer'], ['8', '8', '', 'cijfer'], ['9', '9', '', 'cijfer'], ['min', '−', '◂☼', 'op']],
  [['var', '<i>x</i><span class="tvar"><i>yzt</i><i>abc</i></span>', 'clear var'], ['4', '4', '', 'cijfer'], ['5', '5', '', 'cijfer'], ['6', '6', '', 'cijfer'], ['plus', '+', '☼▸', 'op']],
  [['sto', 'sto▸', 'recall'], ['1', '1', '', 'cijfer'], ['2', '2', '', 'cijfer'], ['3', '3', '', 'cijfer'], ['tog', '<span class="ttog">◂ ▸</span>', '', 'wit']],
  [['on', 'on', 'off'], ['0', '0', 'reset', 'cijfer'], ['dot', '.', ',', 'cijfer'], ['neg', '(−)', 'ans', 'cijfer'], ['enter', 'enter', '', 'wit']]
];
const TWEEDE = { mode: 'quit', del: 'insert', log: 'tenx', prb: 'angle', data: 'stat', ln: 'ex', nd: 'und', e10: 'ndund', table: 'fd', pi: 'hyp', sin: 'asin', cos: 'acos', tan: 'atan',
  div: 'K', pow: 'xroot', lp: 'pct', rp: 'topct', sq: 'sqrt', min: 'donker', var: 'clearvar', plus: 'licht', sto: 'recall', on: 'off', 0: 'reset', dot: 'komma', neg: 'ans' };

function padHTML() {
  let h = '<div class="tikop"><div class="tisol"><i></i><i></i><i></i><i></i></div><div class="tinaam"><b>TI-30XS</b> <span>MultiView</span></div></div><div class="tirooster">';
  RIJEN.forEach((rij, r) => rij.forEach((t, c) => {
    if (!t) return;
    h += `<div class="tic" style="grid-row:${r + 1};grid-column:${c + 1}"><div class="til">${t[2]}</div><button class="tik ${t[3] || ''}" data-t="${t[0]}" aria-label="${t[0]}">${t[1]}</button></div>`;
  }));
  h += `<div class="tipijl" style="grid-row:1/3;grid-column:4/6"><div class="tibal">${['up', 'left', 'right', 'down'].map(p => `<button class="tipk ${p}" data-t="${p}" aria-label="${p}"><span>${{ up: '▴', down: '▾', left: '◂', right: '▸' }[p]}</span></button>`).join('')}<span class="tikern"></span></div></div>`;
  return h + '</div>';
}

/* ---------- toestand ---------- */
const STD_MODUS = { hoek: 'DEG', not: 'NORM', fix: -1, mp: true, und: false, ant: 'AUTO' };
const S = {
  aan: true, tweede: false, hyp: false, ins: true, scherm: 'home', hist: [], hsel: -1, modus: { ...STD_MODUS }, ans: { q: [0n, 1n] }, ansVlag: {},
  vars: { x: 0, y: 0, z: 0, t: 0, a: 0, b: 0, c: 0 }, contrast: 0, K: null, lijst: { L1: [], L2: [], L3: [] }, formule: {}, tbl: { f: [], start: 0, stap: 1, auto: true, x0: 0, sel: 0, askx: [] },
  stat: null, statInst: { soort: 1, data: 'L1', frq: 'ONE', x: 'L1', y: 'L2', rij: 0 }, menu: null, modeRij: 0, modeSel: null, fout: null, dataPos: { k: 0, r: 0, top: 0 }
};
let E = null;          // het invoerveld dat nu bewerkt wordt: { rij: [...], cur: { rij, i } }
let thuis = null;      // de invoerregel op het hoofdscherm
function nieuwVeld() { const rij = []; return { rij, cur: { rij, i: 0 } }; }
thuis = nieuwVeld(); E = thuis;

function bewaar() {
  try {
    const d = { modus: S.modus, vars: S.vars, contrast: S.contrast, lijst: S.lijst, ans: qNaarJson(S.ans), tbl: { f: S.tbl.f, start: S.tbl.start, stap: S.tbl.stap, auto: S.tbl.auto }, formule: S.formule,
      hist: S.hist.slice(-12).map(h => ({ inv: h.inv, w: qNaarJson(h.w), vlag: h.vlag, vorm: h.vorm, conv: h.conv, sto: h.sto })) };
    localStorage.setItem(OPSLAG, JSON.stringify(d));
  } catch (e) {}
}
function laad() {
  try {
    const d = JSON.parse(localStorage.getItem(OPSLAG) || 'null'); if (!d) return;
    Object.assign(S.modus, d.modus || {}); Object.assign(S.vars, d.vars || {}); S.contrast = d.contrast || 0;
    if (d.lijst) S.lijst = d.lijst; if (d.formule) S.formule = d.formule; if (d.ans) S.ans = qUitJson(d.ans);
    if (d.tbl) Object.assign(S.tbl, d.tbl);
    S.hist = (d.hist || []).map(h => ({ ...h, w: qUitJson(h.w) }));
  } catch (e) {}
}
function qNaarJson(v) { return v && v.q ? { q: [String(v.q[0]), String(v.q[1])] } : v; }
function qUitJson(v) { return v && v.q ? { q: [BigInt(v.q[0]), BigInt(v.q[1])] } : v; }

/* ---------- exact rekenen: breuken met BigInt, anders gewone getallen ---------- */
const absB = a => a < 0n ? -a : a;
function ggd(a, b) { a = absB(a); b = absB(b); while (b) [a, b] = [b, a % b]; return a; }
class Fout extends Error { constructor(soort) { super(soort); this.soort = soort; } }
function Q(n, d = 1n) {
  if (d === 0n) throw new Fout('DIVIDE BY 0');
  if (d < 0n) { n = -n; d = -d; }
  const g = ggd(n, d) || 1n; n /= g; d /= g;
  if (absB(n) > 10n ** 40n || d > 10n ** 40n) return { f: Number(n) / Number(d) };
  return { q: [n, d] };
}
const F = x => { if (typeof x !== 'number' || isNaN(x)) throw new Fout('DOMAIN'); if (!isFinite(x)) throw new Fout('OVERFLOW'); return { f: x }; };
const isQ = v => !!v.q;
function num(v) { if (v.q) { const [n, d] = v.q; return Number(n) / Number(d); } return v.f; }
function isGeheel(v) { return v.q ? v.q[1] === 1n : Number.isInteger(v.f); }
function plus(a, b) { return a.q && b.q ? Q(a.q[0] * b.q[1] + b.q[0] * a.q[1], a.q[1] * b.q[1]) : F(num(a) + num(b)); }
function min(a, b) { return a.q && b.q ? Q(a.q[0] * b.q[1] - b.q[0] * a.q[1], a.q[1] * b.q[1]) : F(num(a) - num(b)); }
function keer(a, b) { return a.q && b.q ? Q(a.q[0] * b.q[0], a.q[1] * b.q[1]) : F(num(a) * num(b)); }
function deel(a, b) {
  if (b.q ? b.q[0] === 0n : b.f === 0) throw new Fout('DIVIDE BY 0');
  return a.q && b.q ? Q(a.q[0] * b.q[1], a.q[1] * b.q[0]) : F(num(a) / num(b));
}
function tegen(a) { return a.q ? Q(-a.q[0], a.q[1]) : F(-a.f); }
function wortelB(n) { if (n < 0n) return null; if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x * x === n ? x : null; }
function wortel(a) {
  if (num(a) < 0) throw new Fout('DOMAIN');
  if (a.q) { const p = wortelB(a.q[0]), q = wortelB(a.q[1]); if (p !== null && q !== null) return Q(p, q); }
  return F(Math.sqrt(num(a)));
}
function macht(a, b) {
  if (b.q && b.q[1] === 1n && a.q) {
    const e = b.q[0];
    if (absB(e) <= 200n) {
      if (e === 0n) { if (a.q[0] === 0n) throw new Fout('DOMAIN'); return Q(1n); }
      const n = a.q[0] ** absB(e), d = a.q[1] ** absB(e);
      return e > 0n ? Q(n, d) : Q(d, n);
    }
  }
  if (b.q && b.q[1] === 2n && b.q[0] === 1n) return wortel(a);
  const x = num(a), y = num(b);
  if (x < 0 && !isGeheel(b)) {   // (−8)^(1/3) = −2: een oneven wortel uit een negatief getal mag
    if (b.q && b.q[1] % 2n === 1n) { const r = Math.pow(-x, y); return F(b.q[0] % 2n === 0n ? r : -r); }
    throw new Fout('DOMAIN');
  }
  if (x === 0 && y <= 0) throw new Fout(y === 0 ? 'DOMAIN' : 'DIVIDE BY 0');
  return F(Math.pow(x, y));
}
function nWortel(k, a) {
  const n = num(k), x = num(a);
  if (n === 0) throw new Fout('DOMAIN');
  if (k.q && k.q[1] === 1n && a.q && k.q[0] > 0n && k.q[0] <= 20n && x >= 0) {   // exact als het kan: ³√8 = 2
    const r = Math.round(Math.pow(x, 1 / n) * 1e6) / 1e6, rq = Q(BigInt(Math.round(r * 1e6)), 1000000n);
    const t = macht(rq, k); if (t.q && t.q[0] === a.q[0] && t.q[1] === a.q[1]) return rq;
  }
  if (x < 0) { if (Number.isInteger(n) && Math.abs(n) % 2 === 1) return F(-Math.pow(-x, 1 / n)); throw new Fout('DOMAIN'); }
  return F(Math.pow(x, 1 / n));
}
function faculteit(a) {
  if (!isGeheel(a) || num(a) < 0 || num(a) > 69) throw new Fout('DOMAIN');
  let r = 1n; for (let i = 2n; i <= BigInt(num(a)); i++) r *= i; return Q(r);
}
function permComb(n0, r0, comb) {
  if (!isGeheel(n0) || !isGeheel(r0) || num(n0) < 0 || num(r0) < 0) throw new Fout('DOMAIN');
  const n = BigInt(num(n0)), r = BigInt(num(r0)); if (r > n) return Q(0n);
  let p = 1n; for (let i = 0n; i < r; i++) p *= n - i;
  if (comb) { let f = 1n; for (let i = 2n; i <= r; i++) f *= i; p /= f; }
  return Q(p);
}
const naarRad = x => S.modus.hoek === 'DEG' ? x * Math.PI / 180 : S.modus.hoek === 'GRAD' ? x * Math.PI / 200 : x;
const vanRad = x => S.modus.hoek === 'DEG' ? x * 180 / Math.PI : S.modus.hoek === 'GRAD' ? x * 200 / Math.PI : x;
const schoon = x => Math.abs(x) < 1e-13 ? 0 : x;
function goniometrie(fn, a) {
  const x = num(a);
  switch (fn) {
    case 'sin': return F(schoon(Math.sin(naarRad(x))));
    case 'cos': return F(schoon(Math.cos(naarRad(x))));
    case 'tan': { const r = naarRad(x); if (Math.abs(Math.cos(r)) < 1e-13) throw new Fout('DOMAIN'); return F(schoon(Math.tan(r))); }
    case 'sin⁻¹': if (Math.abs(x) > 1) throw new Fout('DOMAIN'); return F(vanRad(Math.asin(x)));
    case 'cos⁻¹': if (Math.abs(x) > 1) throw new Fout('DOMAIN'); return F(vanRad(Math.acos(x)));
    case 'tan⁻¹': return F(vanRad(Math.atan(x)));
    case 'sinh': return F(Math.sinh(x)); case 'cosh': return F(Math.cosh(x)); case 'tanh': return F(Math.tanh(x));
    case 'sinh⁻¹': return F(Math.asinh(x));
    case 'cosh⁻¹': if (x < 1) throw new Fout('DOMAIN'); return F(Math.acosh(x));
    case 'tanh⁻¹': if (Math.abs(x) >= 1) throw new Fout('DOMAIN'); return F(Math.atanh(x));
    case 'log': if (x <= 0) throw new Fout('DOMAIN'); { const r = Math.log10(x); return Math.abs(r - Math.round(r)) < 1e-12 ? Q(BigInt(Math.round(r))) : F(r); }
    case 'ln': if (x <= 0) throw new Fout('DOMAIN'); return F(Math.log(x));
  }
  throw new Fout('SYNTAX');
}

/* ---------- invoer als boom: een rij bevat tekens (strings) en sjablonen (objecten) ---------- */
// sjablonen: frac {n,d}  mixed {w,n,d}  sqrt {a}  root {k,a}  pow {a}  e {a}  ten {a}  e10 {a}
const VAKKEN = { frac: ['n', 'd'], mixed: ['w', 'n', 'd'], sqrt: ['a'], root: ['k', 'a'], pow: ['a'], e: ['a'], ten: ['a'], e10: ['a'] };
function sjabloon(t) { const o = { t }; VAKKEN[t].forEach(v => o[v] = []); return o; }
function ouderVan(doel, rij = E.rij, ouder = null) {   // { knoop, vak, rij (waar de knoop in staat), i }
  for (let i = 0; i < rij.length; i++) {
    const k = rij[i]; if (typeof k !== 'object') continue;
    for (const v of VAKKEN[k.t]) {
      if (k[v] === doel) return { knoop: k, vak: v, rij, i };
      const r = ouderVan(doel, k[v], k); if (r) return r;
    }
  }
  return null;
}
function voeg(tok) {   // teken of sjabloon op de cursor zetten
  S.hsel = -1;
  const c = E.cur;
  if (!S.ins && c.i < c.rij.length && typeof c.rij[c.i] === 'string' && typeof tok === 'string') c.rij.splice(c.i, 1);
  c.rij.splice(c.i, 0, tok);
  if (typeof tok === 'object') { const v = VAKKEN[tok.t][0]; E.cur = { rij: tok[v], i: 0 }; }
  else c.i++;
}
function naarRechts() {
  const c = E.cur;
  if (c.i < c.rij.length) { const k = c.rij[c.i]; if (typeof k === 'object') { E.cur = { rij: k[VAKKEN[k.t][0]], i: 0 }; return; } c.i++; return; }
  const o = ouderVan(c.rij); if (!o) return false;
  const vs = VAKKEN[o.knoop.t], j = vs.indexOf(o.vak);
  if (j < vs.length - 1) E.cur = { rij: o.knoop[vs[j + 1]], i: 0 }; else E.cur = { rij: o.rij, i: o.i + 1 };
}
function naarLinks() {
  const c = E.cur;
  if (c.i > 0) { const k = c.rij[c.i - 1]; if (typeof k === 'object') { const vs = VAKKEN[k.t], r = k[vs[vs.length - 1]]; E.cur = { rij: r, i: r.length }; return; } c.i--; return; }
  const o = ouderVan(c.rij); if (!o) return false;
  const vs = VAKKEN[o.knoop.t], j = vs.indexOf(o.vak);
  if (j > 0) { const r = o.knoop[vs[j - 1]]; E.cur = { rij: r, i: r.length }; } else E.cur = { rij: o.rij, i: o.i };
}
function verticaal(richting) {   // in een breuk: van teller naar noemer en terug
  let r = E.cur.rij;
  for (let o = ouderVan(r); o; o = ouderVan(o.rij)) {
    if (o.knoop.t === 'frac' || o.knoop.t === 'mixed') {
      const doel = richting > 0 && o.vak === 'n' ? 'd' : richting < 0 && o.vak === 'd' ? 'n' : null;
      if (doel) { const nr = o.knoop[doel]; E.cur = { rij: nr, i: Math.min(E.cur.i, nr.length) }; return true; }
    }
  }
  return false;
}
function wis() {   // delete: het teken rechts van de cursor, aan het eind het teken links
  const c = E.cur;
  if (c.i < c.rij.length) { c.rij.splice(c.i, 1); return; }
  if (c.i > 0) { c.rij.splice(c.i - 1, 1); c.i--; return; }
  const o = ouderVan(c.rij); if (!o) return;   // leeg vakje: het hele sjabloon weg, de inhoud blijft staan
  const inhoud = VAKKEN[o.knoop.t].flatMap(v => o.knoop[v]);
  o.rij.splice(o.i, 1, ...inhoud); E.cur = { rij: o.rij, i: o.i };
}
const leegVeld = () => E.rij.length === 0;
const kopie = x => JSON.parse(JSON.stringify(x));

/* ---------- ontleden en uitrekenen ---------- */
const FUNCS = ['sin⁻¹(', 'cos⁻¹(', 'tan⁻¹(', 'sinh⁻¹(', 'cosh⁻¹(', 'tanh⁻¹(', 'sinh(', 'cosh(', 'tanh(', 'sin(', 'cos(', 'tan(', 'log(', 'ln(', 'randint(', 'R▸Pr(', 'R▸Pθ(', 'P▸Rx(', 'P▸Ry('];
const VARS = ['x', 'y', 'z', 't', 'a', 'b', 'c'];
const POSTFIX = ['²', '⁻¹', '!', '%', '°', '′', '″', 'ʳ', 'ᵍ'];
const CONV = ['▸%', '▸DMS', '▸F◂▸D', '▸n/d◂▸Un/d'];
function reken(rij, ctx) {
  const vlag = ctx.vlag; let i = 0;
  const kijk = () => rij[i], neem = () => rij[i++];
  const isAtoomStart = k => k !== undefined && (typeof k === 'object' ? !['pow', 'e10'].includes(k.t) : /^[0-9.]$/.test(k) || k === 'π' || k === 'ans' || k === 'rand' || k === '(' || VARS.includes(k) || FUNCS.includes(k) || /^L[123]$/.test(k));
  function som() {
    let v = prod();
    while (kijk() === '+' || kijk() === '−') { const op = neem(); const w = prod(); v = op === '+' ? plus(v, w) : min(v, w); }
    return v;
  }
  function prod() {
    let v = comb();
    for (;;) {
      const k = kijk();
      if (k === '×' || k === '÷') { neem(); const w = comb(); v = k === '×' ? keer(v, w) : deel(v, w); }
      else if (isAtoomStart(k)) { const w = comb(); v = keer(v, w); }
      else return v;
    }
  }
  function comb() {
    let v = negatief();
    while (kijk() === ' nPr ' || kijk() === ' nCr ') { const op = neem(); v = permComb(v, negatief(), op === ' nCr '); }
    return v;
  }
  function negatief() { if (kijk() === '‑') { neem(); return tegen(negatief()); } return post(); }
  function post() {
    let v = atoom();
    for (;;) {
      const k = kijk();
      if (k === '²') { neem(); v = keer(v, v); }
      else if (k === '⁻¹') { neem(); v = deel(Q(1n), v); }
      else if (k === '!') { neem(); v = faculteit(v); }
      else if (k === '%') { neem(); v = deel(v, Q(100n)); }
      else if (k === '°' || k === '′' || k === '″') { neem(); const f = k === '°' ? 1 : k === '′' ? 60 : 3600;
        // graden, minuten, seconden: in de hoekmodus omrekenen
        let w = deel(v, Q(BigInt(f))); if (S.modus.hoek === 'RAD') { w = F(num(w) * Math.PI / 180); vlag.pi = true; } else if (S.modus.hoek === 'GRAD') w = keer(w, Q(10n, 9n)); v = w;
        if (k === '°' && (kijk() !== undefined && /^[0-9]$/.test(kijk()))) { /* 30°15′: de minuten worden erbij opgeteld */ const m = post(); v = plus(v, m); } }
      else if (k === 'ʳ') { neem(); v = S.modus.hoek === 'RAD' ? v : F(vanRad(num(v))); }
      else if (k === 'ᵍ') { neem(); v = S.modus.hoek === 'GRAD' ? v : F(vanRad(num(v) * Math.PI / 200)); }
      else if (k && typeof k === 'object' && k.t === 'pow') { neem(); const e = rekenSub(k.a, ctx); v = macht(v, e); if (!isGeheel(e)) vlag.wortel = true; }
      else if (k && typeof k === 'object' && k.t === 'e10') { neem(); v = keer(v, macht(Q(10n), rekenSub(k.a, ctx))); }
      else return v;
    }
  }
  function getal() {
    let s = ''; while (kijk() !== undefined && /^[0-9.]$/.test(kijk())) s += neem();
    if ((s.match(/\./g) || []).length > 1 || s === '.') throw new Fout('SYNTAX');
    if (s.includes('.')) { vlag.dec = true; const [g, d] = s.split('.'); return Q(BigInt((g || '0') + d), 10n ** BigInt(d.length)); }
    return Q(BigInt(s));
  }
  function args() {   // na "func(": argumenten tot ")" (die mag aan het eind ontbreken)
    const a = [som()];
    while (kijk() === ',') { neem(); a.push(som()); }
    if (kijk() === ')') neem(); else if (kijk() !== undefined) throw new Fout('SYNTAX');
    return a;
  }
  function atoom() {
    const k = kijk();
    if (k === undefined) throw new Fout('SYNTAX');
    if (typeof k === 'object') {
      neem();
      if (k.t === 'frac') { if (!k.n.length || !k.d.length) throw new Fout('SYNTAX'); return deel(rekenSub(k.n, ctx), rekenSub(k.d, ctx)); }
      if (k.t === 'mixed') { if (!k.w.length || !k.n.length || !k.d.length) throw new Fout('SYNTAX'); const w = rekenSub(k.w, ctx), b = deel(rekenSub(k.n, ctx), rekenSub(k.d, ctx)); return num(w) < 0 ? min(w, b) : plus(w, b); }
      if (k.t === 'sqrt') { vlag.wortel = true; return wortel(rekenSub(k.a, ctx)); }
      if (k.t === 'root') { vlag.wortel = true; return nWortel(rekenSub(k.k, ctx), rekenSub(k.a, ctx)); }
      if (k.t === 'e') { vlag.dec = vlag.dec || false; const e = rekenSub(k.a, ctx); vlag.e = true; return F(Math.exp(num(e))); }
      if (k.t === 'ten') return macht(Q(10n), rekenSub(k.a, ctx));
      throw new Fout('SYNTAX');
    }
    if (/^[0-9.]$/.test(k)) return getal();
    if (k === 'π') { neem(); vlag.pi = true; return F(Math.PI); }
    if (k === 'ans') { neem(); Object.assign(vlag, S.ansVlag); return S.ans; }
    if (k === 'rand') { neem(); vlag.dec = true; return F(Math.random()); }
    if (VARS.includes(k)) { neem(); const w = ctx.x !== undefined && k === 'x' ? ctx.x : S.vars[k]; return typeof w === 'object' ? w : naarQ(w); }
    if (/^L[123]$/.test(k)) { neem(); if (!ctx.lijst) throw new Fout('SYNTAX'); const w = ctx.lijst[k]; if (w === undefined) throw new Fout('DIM MISMATCH'); return typeof w === 'object' ? w : naarQ(w); }
    if (k === '(') { neem(); const v = som(); if (kijk() === ')') neem(); else if (kijk() !== undefined) throw new Fout('SYNTAX'); return v; }
    if (FUNCS.includes(k)) {
      neem(); const a = args(), fn = k.slice(0, -1);
      if (fn === 'randint') { if (a.length !== 2) throw new Fout('ARGUMENT'); const lo = Math.ceil(num(a[0])), hi = Math.floor(num(a[1])); if (hi < lo) throw new Fout('DOMAIN'); return Q(BigInt(lo + Math.floor(Math.random() * (hi - lo + 1)))); }
      if (fn[0] === 'R' || fn[0] === 'P') {
        if (a.length !== 2) throw new Fout('ARGUMENT'); const p = num(a[0]), q = num(a[1]);
        if (fn === 'R▸Pr') return F(Math.hypot(p, q)); if (fn === 'R▸Pθ') return F(vanRad(Math.atan2(q, p)));
        if (fn === 'P▸Rx') return F(schoon(p * Math.cos(naarRad(q)))); return F(schoon(p * Math.sin(naarRad(q))));
      }
      if (a.length !== 1) throw new Fout('ARGUMENT');
      if (['sin', 'cos', 'tan'].includes(fn)) { vlag.wortel = true; }
      if (/⁻¹$/.test(fn) && S.modus.hoek === 'RAD' && !fn.includes('h')) vlag.pi = true;
      if (fn === 'ln') vlag.dec = true;
      return goniometrie(fn, a[0]);
    }
    throw new Fout('SYNTAX');
  }
  const v = som();
  if (i < rij.length) throw new Fout('SYNTAX');
  return v;
}
function rekenSub(rij, ctx) { if (!rij.length) throw new Fout('SYNTAX'); return reken(rij, ctx); }
function naarQ(x) {   // een opgeslagen getal (decimaal) als exacte breuk als dat netjes kan
  if (typeof x === 'object') return x;
  if (Number.isInteger(x) && Math.abs(x) < 1e15) return Q(BigInt(x));
  const r = herken(x, 10000); return r ? Q(BigInt(r[0]), BigInt(r[1])) : F(x);
}
function uitrekenen(rij0, ctx = {}) {
  ctx.vlag = ctx.vlag || {};
  let rij = rij0.slice(), conv = null, sto = null;
  const a = rij.lastIndexOf('→');
  if (a >= 0) { const v = rij.slice(a + 1); if (v.length !== 1 || !VARS.includes(v[0])) throw new Fout('SYNTAX'); sto = v[0]; rij = rij.slice(0, a); }
  if (CONV.includes(rij[rij.length - 1])) { conv = rij.pop(); if (CONV.includes(rij[rij.length - 1])) throw new Fout('SYNTAX'); }
  if (!rij.length) { if (sto || conv) { rij = ['ans']; } else throw new Fout('SYNTAX'); }
  const w = reken(rij, ctx);
  if (w.f !== undefined && !isFinite(w.f)) throw new Fout('OVERFLOW');
  if (Math.abs(num(w)) >= 1e100) throw new Fout('OVERFLOW');
  return { w, conv, sto, vlag: ctx.vlag };
}

/* ---------- uitkomst tonen ---------- */
function herken(x, maxN = 1000) {   // x ≈ p/q met q ≤ maxN?
  if (!isFinite(x)) return null;
  let h0 = 0, h1 = 1, k0 = 1, k1 = 0, y = x;
  for (let n = 0; n < 40; n++) {
    const a = Math.floor(y), h = a * h1 + h0, k = a * k1 + k0;
    if (k > maxN) break;
    h0 = h1; h1 = h; k0 = k1; k1 = k;
    if (Math.abs(x - h1 / k1) <= 1e-11 * Math.max(1, Math.abs(x))) return Math.abs(h1) < 1e12 ? [h1, k1] : null;
    if (y - a < 1e-14) break; y = 1 / (y - a);
  }
  return null;
}
const KWVRIJ = []; for (let k = 2; k <= 400; k++) { let ok = true; for (let p = 2; p * p <= k; p++) if (k % (p * p) === 0) { ok = false; break; } if (ok) KWVRIJ.push(k); }
function exacteVorm(w, vlag) {   // { soort: 'q'|'wortel'|'pi', ... } of null
  if (w.q) return { soort: 'q', n: w.q[0], d: w.q[1] };
  const x = w.f; if (Math.abs(x) < 1e-300) return { soort: 'q', n: 0n, d: 1n };
  const r = herken(x, 1000); if (r) return { soort: 'q', n: BigInt(r[0]), d: BigInt(r[1]) };
  if (vlag.pi) { const p = herken(x / Math.PI, 1000); if (p && Math.abs(p[0]) <= 1000) return { soort: 'pi', n: p[0], d: p[1] }; }
  if (vlag.wortel) for (const k of KWVRIJ) { const p = herken(x / Math.sqrt(k), 1000); if (p && Math.abs(p[0]) <= 10000) return { soort: 'wortel', n: p[0], d: p[1], k }; }
  return null;
}
function vormVan(h) {   // hoe de uitkomst van een regel uit de geschiedenis getoond wordt
  const m = S.modus, ex = exacteVorm(h.w, h.vlag || {});
  let exact = false;
  if (m.ant === 'DEC') exact = false;
  else if (m.ant === 'FRAC') exact = !!ex && (ex.soort === 'q' || !(h.vlag || {}).dec);
  else exact = !!ex && !(h.vlag || {}).dec && !(h.vlag || {}).e;
  if (ex && ex.soort === 'q' && ex.d === 1n) exact = false;    // gehele getallen gewoon als getal
  if (ex && ex.soort === 'q' && ex.d > 9999n) exact = false;
  if (h.conv === '▸F◂▸D') exact = ex && ex.soort === 'q' ? !exact : false;
  if (h.vorm === 'wissel' && ex && !(ex.soort === 'q' && ex.d === 1n)) exact = !exact;
  return { exact: exact && ex ? ex : null };
}
function fmtGetal(x, mp = S.modus.mp) {   // decimaal volgens de modus: NORM/SCI/ENG en FLOAT/FIX
  const m = S.modus; if (x === 0 && m.not === 'NORM') return m.fix >= 0 ? (0).toFixed(m.fix) : '0';
  const neg = x < 0, a = Math.abs(x);
  let sci = m.not !== 'NORM' || a >= 1e10 || (a < 1e-9 && a > 0) || (m.fix >= 0 && a < Math.pow(10, -m.fix) && a > 0 && false);
  let s;
  if (!sci) {
    if (m.fix >= 0) s = a.toFixed(m.fix);
    else { s = String(Number(a.toPrecision(10))); if (/e/.test(s)) { s = a.toFixed(12).replace(/0+$/, '').replace(/\.$/, ''); } }
    return (neg ? '‑' : '') + s;
  }
  let e = a === 0 ? 0 : Math.floor(Math.log10(a)), man = a / Math.pow(10, e);
  if (m.not === 'ENG') { const e3 = Math.floor(e / 3) * 3; man = a / Math.pow(10, e3); e = e3; }
  if (Number(man.toPrecision(10)) >= (m.not === 'ENG' ? 1000 : 10)) { man /= m.not === 'ENG' ? 1000 : 10; e += m.not === 'ENG' ? 3 : 1; }
  let ms = m.fix >= 0 ? man.toFixed(m.fix) : String(Number(man.toPrecision(m.not === 'ENG' ? 10 : 10)));
  return { sci: true, man: (neg ? '‑' : '') + ms, e };
}
function getalHTML(x) {
  const s = fmtGetal(x);
  if (typeof s === 'string') return tekst(s);
  return S.modus.mp ? `${tekst(s.man)}×10<sup>${tekst(String(s.e).replace('-', '‑'))}</sup>` : `${tekst(s.man)}E${tekst(String(s.e).replace('-', '‑'))}`;
}
const tekst = s => esc(s).replace(/‑/g, '<span class="neg">-</span>');
function breukHTML(n, d) { return S.modus.mp ? `<span class="fr"><span class="fn">${n}</span><span class="fd">${d}</span></span>` : `${n}<span class="bs">/</span>${d}`; }
function exactHTML(ex) {
  const neg = (ex.soort === 'q' ? ex.n < 0n : ex.n < 0), n = absB(BigInt(ex.n)), d = BigInt(ex.d), teken = neg ? '<span class="neg">-</span>' : '';
  if (ex.soort === 'q') {
    if (d === 1n) return teken + n;
    if (S.modus.und && n > d) { const w = n / d, r = n % d; return teken + (S.modus.mp ? `${w}${breukHTML(r, d)}` : `${w}<span class="bs">u</span>${r}<span class="bs">/</span>${d}`); }
    return teken + breukHTML(n, d);
  }
  if (ex.soort === 'pi') { const t = (n === 1n ? '' : n) + 'π'; return teken + (d === 1n ? t : breukHTML(t, d)); }
  const w = S.modus.mp ? `<span class="sq"><span class="wt">√</span><span class="ov">${ex.k}</span></span>` : `√(${ex.k})`, t = (n === 1n ? '' : n) + w;
  return teken + (d === 1n ? t : breukHTML(t, d));
}
function dmsHTML(x) {
  const neg = x < 0; let a = Math.abs(x), g = Math.floor(a), mR = (a - g) * 60, m = Math.floor(mR + 1e-9), s = Math.round((mR - m) * 60 * 1e6) / 1e6;
  if (s >= 60) { s -= 60; m++; } if (m >= 60) { m -= 60; g++; }
  return (neg ? '<span class="neg">-</span>' : '') + `${g}°${m}′${String(s).replace(/(\.\d{4})\d+/, '$1')}″`;
}
function uitkomstHTML(h) {
  if (h.sto && h.conv === null && false) return '';
  const x = num(h.w);
  if (h.conv === '▸%') return getalHTML(x * 100) + '%';
  if (h.conv === '▸DMS') return dmsHTML(x);
  const v = vormVan(h);
  if (v.exact) {
    if (h.conv === '▸n/d◂▸Un/d' && v.exact.soort === 'q') { const o = S.modus.und; S.modus.und = !o; const r = exactHTML(v.exact); S.modus.und = o; return r; }
    return exactHTML(v.exact);
  }
  return getalHTML(x);
}

/* ---------- invoer tonen (MathPrint of Classic) ---------- */
const TOON = { '−': '−', '×': '×', '÷': '÷', '‑': '<span class="neg">-</span>', 'ans': 'ans', '→': '→', '²': '<sup>2</sup>', '⁻¹': '<sup>-1</sup>', ' nPr ': '<span class="op"> nPr </span>', ' nCr ': '<span class="op"> nCr </span>',
  'sin⁻¹(': 'sin<sup>-1</sup>(', 'cos⁻¹(': 'cos<sup>-1</sup>(', 'tan⁻¹(': 'tan<sup>-1</sup>(', 'sinh⁻¹(': 'sinh<sup>-1</sup>(', 'cosh⁻¹(': 'cosh<sup>-1</sup>(', 'tanh⁻¹(': 'tanh<sup>-1</sup>(',
  '▸F◂▸D': '▸F◂▸D', '▸n/d◂▸Un/d': '▸<i>n</i>/<i>d</i>◂▸U<i>n</i>/<i>d</i>', 'π': 'π' };
const CUR = '<span class="cur"></span>';
function rijHTML(rij, cur, mp = S.modus.mp) {
  let h = '';
  const metCur = i => cur && cur.rij === rij && cur.i === i ? CUR : '';
  rij.forEach((k, i) => {
    h += metCur(i);
    if (typeof k === 'string') { h += TOON[k] !== undefined ? TOON[k] : /^[a-zt]$/.test(k) && k.length === 1 ? `<i>${k}</i>` : esc(k); return; }
    const vak = v => { const r = k[v], b = rijHTML(r, cur, mp); return r.length || (cur && cur.rij === r) ? b : `<span class="leeg">${b}</span>`; };
    if (!mp) {   // Classic: alles op één regel
      if (k.t === 'frac') h += `${vak('n')}<span class="bs">/</span>${vak('d')}`;
      else if (k.t === 'mixed') h += `${vak('w')}<span class="bs">u</span>${vak('n')}<span class="bs">/</span>${vak('d')}`;
      else if (k.t === 'sqrt') h += `√(${vak('a')})`;
      else if (k.t === 'root') h += `${vak('k')}<sup>x</sup>√(${vak('a')})`;
      else if (k.t === 'pow') h += `^(${vak('a')})`;
      else if (k.t === 'e') h += `e^(${vak('a')})`;
      else if (k.t === 'ten') h += `10^(${vak('a')})`;
      else if (k.t === 'e10') h += `E${vak('a')}`;
      return;
    }
    if (k.t === 'frac') h += `<span class="fr"><span class="fn">${vak('n')}</span><span class="fd">${vak('d')}</span></span>`;
    else if (k.t === 'mixed') h += `${vak('w')}<span class="fr"><span class="fn">${vak('n')}</span><span class="fd">${vak('d')}</span></span>`;
    else if (k.t === 'sqrt') h += `<span class="sq"><span class="wt">√</span><span class="ov">${vak('a')}</span></span>`;
    else if (k.t === 'root') h += `<span class="sq"><sup class="ri">${vak('k')}</sup><span class="wt">√</span><span class="ov">${vak('a')}</span></span>`;
    else if (k.t === 'pow') h += `<sup>${vak('a')}</sup>`;
    else if (k.t === 'e') h += `<i>e</i><sup>${vak('a')}</sup>`;
    else if (k.t === 'ten') h += `10<sup>${vak('a')}</sup>`;
    else if (k.t === 'e10') h += `×10<sup>${vak('a')}</sup>`;
  });
  return h + metCur(rij.length);
}

/* ---------- toetsen ---------- */
let laatsteToets = null;
const OPERATOR_ANS = ['plus', 'min', 'mul', 'div', 'pow', 'sq', 'inv', 'sto', 'pct', 'topct', 'e10'];
function druk(t) {
  if (!S.aan) { if (t === 'on') { S.aan = true; S.tweede = false; teken(); } return; }
  let k = t;
  if (S.tweede && TWEEDE[t]) k = TWEEDE[t];
  if (t !== '2nd') S.tweede = false;
  if (t === '2nd') { S.tweede = !S.tweede; teken(); return; }
  if (k === 'off') { S.aan = false; teken(); return; }
  if (k === 'donker' || k === 'licht') { S.contrast = Math.max(-4, Math.min(4, S.contrast + (k === 'donker' ? 1 : -1))); bewaar(); teken(); return; }
  if (k === 'on') { if (S.scherm !== 'home') naarHuis(); teken(); return; }
  if (k === 'quit') { naarHuis(); teken(); return; }
  try {
    if (S.scherm === 'fout') toetsFout(k);
    else if (S.scherm === 'menu') toetsMenu(k);
    else if (S.scherm === 'mode') toetsMode(k);
    else if (S.scherm === 'tabel') toetsTabel(k);
    else if (S.scherm === 'data') toetsData(k);
    else if (S.scherm === 'statin') toetsStatIn(k);
    else if (S.scherm === 'statuit') toetsStatUit(k);
    else toetsInvoer(k);
  } catch (e) {
    if (e instanceof Fout) { S.fout = { soort: e.soort, terug: S.scherm === 'fout' ? 'home' : S.scherm }; S.scherm = 'fout'; } else { console.error(e); }
  }
  laatsteToets = k;
  teken();
}
function naarHuis() { S.scherm = 'home'; S.menu = null; S.hsel = -1; if (S.K && S.K.bezig) S.K = null; E = thuis; }
/* de toetsen die iets in een invoerveld zetten (hoofdscherm, f(x)= van de tabel, K=, formule) */
function toetsInvoer(k) {
  const opHuis = S.scherm === 'home';
  if (opHuis && S.hsel >= 0 && !['up', 'down', 'enter', 'clear'].includes(k)) S.hsel = -1;
  if (opHuis && OPERATOR_ANS.includes(k) && leegVeld() && S.hist.length && !(k === 'sto' && false)) { voeg('ans'); }
  const C = { 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', dot: '.', plus: '+', min: '−', mul: '×', div: '÷', lp: '(', rp: ')', neg: '‑', komma: ',', sq: '²', inv: '⁻¹', pct: '%', ans: 'ans' };
  if (C[k] !== undefined) return voeg(C[k]);
  switch (k) {
    case 'pi': return voeg('π');
    case 'sin': case 'cos': case 'tan': return voeg(k + (S.hyp ? 'h' : '') + '('), void (S.hyp = false);
    case 'asin': case 'acos': case 'atan': { const f = k.slice(1) + (S.hyp ? 'h' : '') + '⁻¹('; S.hyp = false; return voeg(f); }
    case 'hyp': S.hyp = !S.hyp; return;
    case 'log': return voeg('log(');
    case 'ln': return voeg('ln(');
    case 'tenx': return voeg(sjabloon('ten'));
    case 'ex': return voeg(sjabloon('e'));
    case 'nd': return voeg(sjabloon('frac'));
    case 'und': return voeg(sjabloon('mixed'));
    case 'e10': return voeg(sjabloon('e10'));
    case 'pow': return voeg(sjabloon('pow'));
    case 'sqrt': return voeg(sjabloon('sqrt'));
    case 'xroot': {   // het getal ervoor wordt de index: 3 x√ 8 = ³√8
      const r = E.cur.rij; let j = E.cur.i; while (j > 0 && typeof r[j - 1] === 'string' && /^[0-9.]$/.test(r[j - 1])) j--;
      const o = sjabloon('root'); o.k = r.splice(j, E.cur.i - j); E.cur.i = j; voeg(o);
      if (o.k.length) E.cur = { rij: o.a, i: 0 }; return; }
    case 'topct': return voeg('▸%');
    case 'fd': return voeg('▸F◂▸D');
    case 'ndund': return voeg('▸n/d◂▸Un/d');
    case 'var': {   // x, en nog eens drukken: y z t a b c
      const r = E.cur.rij, vorige = r[E.cur.i - 1];
      if (laatsteToets === 'var' && VARS.includes(vorige)) { r[E.cur.i - 1] = VARS[(VARS.indexOf(vorige) + 1) % VARS.length]; return; }
      return voeg('x'); }
    case 'sto': if (!opHuis) return; return voeg('→');
    case 'left': if (opHuis && S.hsel >= 0) return; return naarLinks();
    case 'right': if (opHuis && S.hsel >= 0) return; return naarRechts();
    case 'up': if (verticaal(-1)) return; if (opHuis) return historie(1); return;
    case 'down': if (verticaal(1)) return; if (opHuis) return historie(-1); return;
    case 'del': return wis();
    case 'insert': S.ins = !S.ins; return;
    case 'clear':
      if (S.scherm === 'Kin') { S.K = null; naarHuis(); return; }
      if (S.scherm === 'tabelf' || S.scherm === 'formule') { if (!leegVeld()) { E.rij.length = 0; E.cur = { rij: E.rij, i: 0 }; return; } naarHuis(); return; }
      if (S.hsel >= 0) { S.hsel = -1; return; }
      if (leegVeld()) { S.hist = []; bewaar(); return; }
      E.rij.length = 0; E.cur = { rij: E.rij, i: 0 }; return;
    case 'enter': return enter();
    case 'tog': return wissel();
    case 'mode': S.scherm = 'mode'; S.modeRij = 0; S.modeSel = null; return;
    case 'prb': return open('prb');
    case 'angle': return open('angle');
    case 'stat': if (!opHuis) return; return open('stat');
    case 'recall': return open('recall');
    case 'clearvar': return open('clearvar');
    case 'reset': return open('reset');
    case 'data':
      if (S.scherm === 'formule') return open('lijsten');
      if (!opHuis) return; S.scherm = 'data'; return;
    case 'table': if (!opHuis) return; S.scherm = 'tabelf'; E = { rij: S.tbl.f, cur: { rij: S.tbl.f, i: S.tbl.f.length } }; return;
    case 'K':
      if (S.K && !S.K.bezig) { S.K = null; return; }   // nog eens: constante uit
      if (!opHuis) return; S.K = { rij: [], bezig: true }; S.scherm = 'Kin'; E = { rij: S.K.rij, cur: { rij: S.K.rij, i: 0 } }; return;
  }
}
function historie(stap) {   // pijl omhoog/omlaag: een eerdere invoer of uitkomst kiezen
  const n = S.hist.length * 2; if (!n) return;
  let s = S.hsel + stap; if (s < 0) { S.hsel = -1; return; } if (s >= n) s = n - 1; S.hsel = s;
}
function enter() {
  if (S.scherm === 'tabelf') { S.scherm = 'tabel'; S.tbl.fase = 'setup'; S.tbl.rij = 0; E = thuis; bewaar(); return; }
  if (S.scherm === 'formule') { const L = S.formLijst; if (E.rij.length) S.formule[L] = kopie(E.rij); else delete S.formule[L]; pasFormulesToe(); S.scherm = 'data'; E = thuis; bewaar(); return; }
  if (S.scherm === 'Kin') {
    if (!E.rij.length || !['+', '−', '×', '÷'].includes(E.rij[0]) && !(typeof E.rij[0] === 'object' && E.rij[0].t === 'pow')) throw new Fout('SYNTAX');
    S.K = { rij: kopie(E.rij), bezig: false }; naarHuis(); return;
  }
  if (S.hsel >= 0) {   // een eerdere regel overnemen
    const h = S.hist[S.hist.length - 1 - Math.floor(S.hsel / 2)], isUit = S.hsel % 2 === 0;
    S.hsel = -1;
    if (isUit) { const x = num(h.w); const s = String(Number(x.toPrecision(10))); for (const ch of s.replace('-', '‑').replace(/e\+?/, 'E')) { if (ch === 'E') { const o = sjabloon('e10'); voeg(o); continue; } voeg(ch); } if (E.cur.rij !== thuis.rij) naarRechts(); }
    else { const kp = kopie(h.inv); thuis.rij.splice(0, thuis.rij.length, ...kp); E = thuis; E.cur = { rij: thuis.rij, i: thuis.rij.length }; }
    return;
  }
  let rij = thuis.rij;
  if (!rij.length) { if (!S.hist.length) return; rij = kopie(S.hist[S.hist.length - 1].inv); }   // enter op een lege regel: de vorige nog eens
  let inv = rij;
  if (S.K && !S.K.bezig && rij.length && rij.every(k => typeof k === 'string' && /^[0-9.‑]$/.test(k))) inv = rij.concat(kopie(S.K.rij));   // constante: + 3 erachter
  const r = uitrekenen(inv);
  S.ans = r.w; S.ansVlag = { ...r.vlag };
  if (r.sto) S.vars[r.sto] = r.w.q ? (r.w.q[1] === 1n ? Number(r.w.q[0]) : num(r.w)) : r.w.f;
  S.hist.push({ inv: kopie(inv), w: r.w, vlag: r.vlag, conv: r.conv, sto: r.sto, vorm: null });
  if (S.hist.length > 40) S.hist.shift();
  thuis.rij.length = 0; thuis.cur = { rij: thuis.rij, i: 0 }; E = thuis;
  bewaar();
}
function wissel() {   // ◂▸: de laatste uitkomst exact of decimaal
  const h = S.hist[S.hist.length - 1]; if (!h) return;
  h.vorm = h.vorm === 'wissel' ? null : 'wissel';
}
function toetsFout(k) {
  if (k === 'clear' || k === 'enter') { S.scherm = 'home'; E = thuis; return; }
  if (k === 'left' || k === 'right') { S.scherm = S.fout.terug === 'fout' ? 'home' : S.fout.terug; if (!['home', 'tabelf', 'formule', 'Kin'].includes(S.scherm)) S.scherm = 'home'; return; }
}

/* ---------- menu's ---------- */
function open(soort) {
  const ins = (t, terug) => () => { S.scherm = S.menu.terug; voeg(t); };
  const terug = S.scherm;
  let tabs;
  if (soort === 'prb') tabs = [{ naam: 'PRB', items: [['nPr', ins(' nPr ')], ['nCr', ins(' nCr ')], ['!', ins('!')]] }, { naam: 'RAND', items: [['rand', ins('rand')], ['randint(', ins('randint(')]] }];
  else if (soort === 'angle') tabs = [{ naam: 'DMS', items: [['°', ins('°')], ['′', ins('′')], ['″', ins('″')], ['ʳ', ins('ʳ')], ['ᵍ', ins('ᵍ')], ['▸DMS', ins('▸DMS')]] },
    { naam: 'R◂▸P', items: [['R▸Pr(', ins('R▸Pr(')], ['R▸Pθ(', ins('R▸Pθ(')], ['P▸Rx(', ins('P▸Rx(')], ['P▸Ry(', ins('P▸Ry(')]] }];
  else if (soort === 'stat') tabs = [{ naam: 'STATS', items: [['1-Var Stats', () => { S.statInst.soort = 1; S.statInst.rij = 0; S.scherm = 'statin'; }], ['2-Var Stats', () => { S.statInst.soort = 2; S.statInst.rij = 0; S.scherm = 'statin'; }],
    ...(S.stat ? [['StatVars', () => { S.scherm = 'statuit'; S.statSel = 0; }]] : [])] }];
  else if (soort === 'recall') tabs = [{ naam: 'RECALL VAR', items: VARS.map(v => [`${v} = ${fmtKort(S.vars[v])}`, () => { S.scherm = S.menu.terug; voeg(v); }]), kol: true }];
  else if (soort === 'clearvar') tabs = [{ naam: 'CLEAR VAR?', items: [['Yes', () => { VARS.forEach(v => S.vars[v] = 0); S.scherm = 'home'; bewaar(); }], ['No', () => { S.scherm = S.menu.terug; }]] }];
  else if (soort === 'reset') tabs = [{ naam: 'RESET?', items: [['No', () => { S.scherm = S.menu.terug; }], ['Yes', () => { resetAlles(); }]] }];
  else if (soort === 'datamenu') tabs = [{ naam: 'CLEAR', items: [['Clear L1', () => wisLijst('L1')], ['Clear L2', () => wisLijst('L2')], ['Clear L3', () => wisLijst('L3')], ['Clear ALL', () => ['L1', 'L2', 'L3'].forEach(wisLijst)]] },
    { naam: 'FORMULA', items: [['Add/Edit Frmla', () => { const L = 'L' + (S.dataPos.k + 1); S.formLijst = L; const r = S.formule[L] ? kopie(S.formule[L]) : []; E = { rij: r, cur: { rij: r, i: r.length } }; S.scherm = 'formule'; }],
      ['Clear Frmla', () => { delete S.formule['L' + (S.dataPos.k + 1)]; S.scherm = 'data'; bewaar(); }], ['Clear ALL Frmla', () => { S.formule = {}; S.scherm = 'data'; bewaar(); }]] }];
  else if (soort === 'lijsten') tabs = [{ naam: 'LIST', items: [['L1', ins('L1')], ['L2', ins('L2')], ['L3', ins('L3')]] }];
  S.menu = { tabs, tab: 0, sel: 0, terug, soort }; S.scherm = 'menu';
}
function wisLijst(L) { S.lijst[L] = []; delete S.formule[L]; S.scherm = 'data'; S.dataPos.r = 0; S.dataPos.top = 0; pasFormulesToe(); bewaar(); }
function resetAlles() {
  Object.assign(S, { modus: { ...STD_MODUS }, vars: { x: 0, y: 0, z: 0, t: 0, a: 0, b: 0, c: 0 }, hist: [], ans: Q(0n), ansVlag: {}, K: null, lijst: { L1: [], L2: [], L3: [] }, formule: {}, stat: null, contrast: 0, hyp: false, ins: true });
  Object.assign(S.tbl, { f: [], start: 0, stap: 1, auto: true, askx: [] });
  thuis = nieuwVeld(); E = thuis; S.scherm = 'home'; S.menu = null; bewaar();
}
function fmtKort(x) { if (typeof x === 'object') x = num(x); const s = fmtGetal(x, false); return typeof s === 'string' ? s.replace('‑', '-') : s.man.replace('‑', '-') + 'E' + s.e; }
function toetsMenu(k) {
  const M = S.menu, T = M.tabs[M.tab];
  if (k === 'left' || k === 'right') { if (M.tabs.length > 1) { M.tab = (M.tab + (k === 'right' ? 1 : M.tabs.length - 1)) % M.tabs.length; M.sel = 0; } return; }
  if (k === 'up') { M.sel = Math.max(0, M.sel - 1); return; }
  if (k === 'down') { M.sel = Math.min(T.items.length - 1, M.sel + 1); return; }
  if (/^[1-9]$/.test(k) && +k <= T.items.length) { M.sel = +k - 1; return T.items[M.sel][1](); }
  if (k === 'enter') return T.items[M.sel][1]();
  if (k === 'clear' || k === M.soort || (M.soort === 'datamenu' && k === 'data')) { S.scherm = M.terug; if (S.scherm === 'menu') S.scherm = 'home'; return; }
}

/* ---------- mode ---------- */
const MODE_RIJEN = [
  ['hoek', [['DEG', 'DEG'], ['RAD', 'RAD'], ['GRAD', 'GRAD']]],
  ['not', [['NORM', 'NORM'], ['SCI', 'SCI'], ['ENG', 'ENG']]],
  ['fix', [[-1, 'FLOAT'], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => [n, String(n)])]],
  ['mp', [[false, 'CLASSIC'], [true, 'MATHPRINT']]],
  ['und', [[true, 'U<i>n</i>/<i>d</i>'], [false, '<i>n</i>/<i>d</i>']]],
  ['ant', [['AUTO', 'AUTO'], ['DEC', 'DEC'], ['FRAC', 'FRAC']], 'ANSWER: ']
];
function toetsMode(k) {
  const r = MODE_RIJEN[S.modeRij], huidig = r[1].findIndex(o => o[0] === S.modus[r[0]]);
  if (S.modeSel === null) S.modeSel = huidig;
  if (k === 'right') { S.modeSel = Math.min(r[1].length - 1, S.modeSel + 1); return; }
  if (k === 'left') { S.modeSel = Math.max(0, S.modeSel - 1); return; }
  if (k === 'down' || k === 'up') { S.modeRij = Math.max(0, Math.min(MODE_RIJEN.length - 1, S.modeRij + (k === 'down' ? 1 : -1))); const r2 = MODE_RIJEN[S.modeRij]; S.modeSel = r2[1].findIndex(o => o[0] === S.modus[r2[0]]); return; }
  if (k === 'enter') { S.modus[r[0]] = r[1][S.modeSel][0]; bewaar(); return; }
  if (k === 'clear' || k === 'mode') { naarHuis(); return; }
}

/* ---------- tabel ---------- */
function tabelWaarde(x) {
  try { const r = uitrekenen(S.tbl.f, { x: naarQ(x) }); const h = { w: r.w, vlag: r.vlag, conv: null }; return h; } catch (e) { return null; }
}
function toetsTabel(k) {
  const T = S.tbl;
  if (T.fase === 'setup') {   // Start=, Step=, Auto / Ask-x, OK
    if (k === 'up') { T.rij = Math.max(0, T.rij - 1); T.buf = null; return; }
    if (k === 'down') { opslaanBuf(); T.rij = Math.min(3, T.rij + 1); return; }
    if (T.rij === 2 && (k === 'left' || k === 'right')) { T.auto = k === 'left'; return; }
    if (T.rij <= 1) {
      const C = { 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', dot: '.', neg: '-' };
      if (C[k] !== undefined) { T.buf = (T.buf || '') + C[k]; return; }
      if (k === 'del') { T.buf = (T.buf || '').slice(0, -1); return; }
      if (k === 'clear') { T.buf = ''; return; }
      if (k === 'enter') { opslaanBuf(); T.rij++; return; }
    }
    if (k === 'enter' && T.rij === 3) { T.fase = 'zien'; T.sel = 0; T.x0 = T.start; T.kol = 0; T.askx = T.auto ? [] : (T.askx || []); bewaar(); return; }
    if (k === 'enter' && T.rij === 2) { T.rij = 3; return; }
    if (k === 'clear') { naarHuis(); return; }
    return;
  }
  // tabel bekijken
  if (k === 'up') { if (T.sel > 0) T.sel--; else if (T.auto) T.x0 -= T.stap; return; }
  if (k === 'down') { if (T.sel < 2) T.sel++; else if (T.auto) T.x0 += T.stap; else if (T.askx.length > 2) T.askx.push(null); return; }
  if (k === 'left' || k === 'right') { T.kol = k === 'right' ? 1 : 0; return; }
  if (!T.auto) {   // Ask-x: zelf x invullen
    const C = { 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', dot: '.', neg: '-' };
    if (C[k] !== undefined) { T.buf = (T.buf || '') + C[k]; return; }
    if (k === 'enter' && T.buf) { const x = parseFloat(T.buf); if (!isNaN(x)) T.askx[T.sel] = x; T.buf = null; if (T.sel < 2) T.sel++; return; }
    if (k === 'del') { T.buf = (T.buf || '').slice(0, -1); return; }
  }
  if (k === 'clear' || k === 'table') { if (k === 'table') { S.scherm = 'tabelf'; E = { rij: T.f, cur: { rij: T.f, i: T.f.length } }; return; } naarHuis(); return; }
}
function opslaanBuf() { const T = S.tbl; if (T.buf != null && T.buf !== '' && T.rij <= 1) { const x = parseFloat(T.buf.replace('-', '-')); if (!isNaN(x)) T[T.rij === 0 ? 'start' : 'stap'] = x; } T.buf = null; }

/* ---------- lijsten (data) en statistiek ---------- */
function pasFormulesToe() {
  for (const L of ['L1', 'L2', 'L3']) {
    const f = S.formule[L]; if (!f) continue;
    const n = Math.max(...['L1', 'L2', 'L3'].filter(x => x !== L && !S.formule[x]).map(x => S.lijst[x].length), 0), uit = [];
    for (let i = 0; i < n; i++) { const ctx = { lijst: {} }; ['L1', 'L2', 'L3'].forEach(x => { if (S.lijst[x][i] !== undefined) ctx.lijst[x] = naarQ(S.lijst[x][i]); }); try { uit.push(num(uitrekenen(f, ctx).w)); } catch (e) { break; } }
    S.lijst[L] = uit;
  }
}
function toetsData(k) {
  const P = S.dataPos, L = 'L' + (P.k + 1), lijst = S.lijst[L];
  const C = { 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', dot: '.', neg: '-' };
  const bewaarBuf = () => { if (P.buf != null && P.buf !== '' && !S.formule[L]) { const x = parseFloat(P.buf); if (!isNaN(x)) { lijst[P.r] = x; pasFormulesToe(); bewaar(); } } P.buf = null; };
  if (C[k] !== undefined && !S.formule[L]) { if (P.buf == null) P.buf = ''; P.buf += C[k]; return; }
  if (k === 'nd' || k === 'pi' || k === 'sq') return;
  if (k === 'enter' || k === 'down') { bewaarBuf(); if (P.r < lijst.length && P.r < 41) P.r++; if (P.r - P.top > 2) P.top = P.r - 2; return; }
  if (k === 'up') { bewaarBuf(); if (P.r > 0) P.r--; if (P.r < P.top) P.top = P.r; return; }
  if (k === 'left' || k === 'right') { bewaarBuf(); P.k = (P.k + (k === 'right' ? 1 : 2)) % 3; P.r = Math.min(P.r, S.lijst['L' + (P.k + 1)].length); return; }
  if (k === 'del') { if (P.buf) { P.buf = P.buf.slice(0, -1); return; } if (P.r < lijst.length && !S.formule[L]) { lijst.splice(P.r, 1); pasFormulesToe(); bewaar(); } return; }
  if (k === 'clear') { if (P.buf != null) { P.buf = ''; return; } naarHuis(); return; }
  if (k === 'data') { bewaarBuf(); open('datamenu'); return; }
  if (k === 'stat') { bewaarBuf(); naarHuis(); open('stat'); return; }
}
function berekenStat() {
  const I = S.statInst;
  if (I.soort === 1) {
    const xs = S.lijst[I.data].slice(), fr = I.frq === 'ONE' ? xs.map(() => 1) : S.lijst[I.frq].slice(0, xs.length);
    if (!xs.length) throw new Fout('DIM MISMATCH'); if (fr.length < xs.length) throw new Fout('DIM MISMATCH');
    const n = fr.reduce((a, b) => a + b, 0); if (n <= 0) throw new Fout('STAT');
    const sx = xs.reduce((a, x, i) => a + x * fr[i], 0), sx2 = xs.reduce((a, x, i) => a + x * x * fr[i], 0), gem = sx / n;
    const ss = xs.reduce((a, x, i) => a + fr[i] * (x - gem) ** 2, 0);
    const uit = []; xs.forEach((x, i) => { for (let j = 0; j < fr[i]; j++) uit.push(x); }); uit.sort((a, b) => a - b);
    const med = a => a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2, h = Math.floor(uit.length / 2);
    S.stat = { soort: 1, rijen: [['n', n], ['x̄', gem], ['Sx', n > 1 ? Math.sqrt(ss / (n - 1)) : NaN], ['σx', Math.sqrt(ss / n)], ['Σx', sx], ['Σx²', sx2], ['minX', uit[0]],
      ['Q1', uit.length > 1 ? med(uit.slice(0, h)) : uit[0]], ['Med', med(uit)], ['Q3', uit.length > 1 ? med(uit.slice(uit.length - h)) : uit[0]], ['maxX', uit[uit.length - 1]]] };
  } else {
    const xs = S.lijst[I.x], ys = S.lijst[I.y], n = Math.min(xs.length, ys.length);
    if (!n || xs.length !== ys.length) throw new Fout('DIM MISMATCH');
    let sx = 0, sy = 0, sx2 = 0, sy2 = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; sx2 += xs[i] ** 2; sy2 += ys[i] ** 2; sxy += xs[i] * ys[i]; }
    const gx = sx / n, gy = sy / n, Sxx = sx2 - n * gx * gx, Syy = sy2 - n * gy * gy, Sxy = sxy - n * gx * gy;
    const a = Sxx ? Sxy / Sxx : NaN, b = gy - a * gx, r = Sxx && Syy ? Sxy / Math.sqrt(Sxx * Syy) : NaN;
    S.stat = { soort: 2, rijen: [['n', n], ['x̄', gx], ['Sx', n > 1 ? Math.sqrt(Sxx / (n - 1)) : NaN], ['σx', Math.sqrt(Sxx / n)], ['ȳ', gy], ['Sy', n > 1 ? Math.sqrt(Syy / (n - 1)) : NaN], ['σy', Math.sqrt(Syy / n)],
      ['Σx', sx], ['Σx²', sx2], ['Σy', sy], ['Σy²', sy2], ['Σxy', sxy], ['a', a], ['b', b], ['r', r], ['r²', r * r], ['minX', Math.min(...xs)], ['maxX', Math.max(...xs)], ['minY', Math.min(...ys)], ['maxY', Math.max(...ys)]] };
  }
  S.scherm = 'statuit'; S.statSel = 0;
}
function statInRijen() { return S.statInst.soort === 1 ? [['DATA', 'data', ['L1', 'L2', 'L3']], ['FRQ', 'frq', ['ONE', 'L1', 'L2', 'L3']], ['CALC']] : [['xDATA', 'x', ['L1', 'L2', 'L3']], ['yDATA', 'y', ['L1', 'L2', 'L3']], ['CALC']]; }
function toetsStatIn(k) {
  const I = S.statInst, R = statInRijen(), r = R[I.rij];
  if (k === 'up') { I.rij = Math.max(0, I.rij - 1); return; }
  if (k === 'down') { I.rij = Math.min(R.length - 1, I.rij + 1); return; }
  if ((k === 'left' || k === 'right') && r[2]) { const j = r[2].indexOf(I[r[1]]); I[r[1]] = r[2][(j + (k === 'right' ? 1 : r[2].length - 1)) % r[2].length]; return; }
  if (k === 'enter') { if (!r[2]) berekenStat(); else I.rij++; return; }
  if (k === 'clear') { naarHuis(); return; }
}
function toetsStatUit(k) {
  const n = S.stat.rijen.length;
  if (k === 'up') { S.statSel = Math.max(0, S.statSel - 1); return; }
  if (k === 'down') { S.statSel = Math.min(n - 1, S.statSel + 1); return; }
  if (k === 'enter' || /^[1-9]$/.test(k)) {   // de waarde naar het hoofdscherm
    const v = S.stat.rijen[/^[1-9]$/.test(k) ? Math.min(n, +k) - 1 : S.statSel][1]; naarHuis();
    if (isFinite(v)) for (const ch of String(Number(v.toPrecision(10))).replace('-', '‑')) voeg(ch === 'e' ? '×' : ch);
    return;
  }
  if (k === 'clear' || k === 'stat') { naarHuis(); return; }
}

/* ---------- scherm tekenen ---------- */
function indicatoren(extra = '') {
  const m = S.modus, i = [];
  if (S.tweede) i.push('<b class="i2">2ND</b>');
  if (S.hyp) i.push('HYP');
  if (!S.ins) i.push('INS');
  if (m.fix >= 0) i.push('FIX');
  if (m.not !== 'NORM') i.push(m.not);
  if (S.K && !S.K.bezig) i.push('K');
  i.push(m.hoek);
  return `<div class="ti-ind"><span>${i.join(' ')}</span><span>${extra}</span></div>`;
}
function scherm() {
  if (!S.aan) return '<div class="ti-uit"></div>';
  const m = S.modus;
  if (S.scherm === 'fout') return indicatoren() + `<div class="ti-lijnen"><div class="ti-r">${esc(S.fout.soort)} ERROR</div><div class="ti-r ti-klein">Press ◂ ▸ to GOTO</div><div class="ti-r ti-klein">Press clear to QUIT</div></div>`;
  if (S.scherm === 'mode') {
    const top = Math.max(0, Math.min(S.modeRij - 3, MODE_RIJEN.length - 4));
    return indicatoren() + '<div class="ti-lijnen">' + MODE_RIJEN.slice(top, top + 4).map((r, j) => {
      const ri = top + j;
      return `<div class="ti-r ti-mode">${r[2] || ''}${r[1].map((o, oi) => { const aan = S.modus[r[0]] === o[0], cursor = ri === S.modeRij && (S.modeSel === null ? aan : S.modeSel === oi); return `<span class="${aan ? 'inv' : ''}${cursor ? ' knip' : ''}">${o[1]}</span>`; }).join(' ')}</div>`;
    }).join('') + '</div>';
  }
  if (S.scherm === 'menu') {
    const M = S.menu, T = M.tabs[M.tab], top = Math.max(0, Math.min(M.sel - 2, T.items.length - 3));
    const kop = M.tabs.map((t, j) => `<span class="${j === M.tab ? 'inv' : ''}">${esc(t.naam)}</span>`).join('&nbsp;&nbsp;');
    const pijl = (top > 0 ? '▴' : '') + (top + 3 < T.items.length ? '▾' : '');
    return indicatoren(pijl) + `<div class="ti-lijnen"><div class="ti-r">${kop}</div>` + T.items.slice(top, top + 3).map((it, j) => `<div class="ti-r"><span class="${top + j === M.sel ? 'inv' : ''}">${top + j + 1}:</span>${esc(it[0])}</div>`).join('') + '</div>';
  }
  if (S.scherm === 'tabelf' || S.scherm === 'Kin' || S.scherm === 'formule') {
    const kop = S.scherm === 'tabelf' ? '<i>f</i>(<i>x</i>)=' : S.scherm === 'Kin' ? 'K=' : `${S.formLijst}=`;
    return indicatoren() + `<div class="ti-lijnen">${S.scherm === 'formule' ? '<div class="ti-r ti-klein">Add/Edit formula</div>' : S.scherm === 'Kin' ? '<div class="ti-r ti-klein">CONSTANT</div>' : '<div class="ti-r ti-klein">TABLE</div>'}<div class="ti-r ti-inv">${kop}${rijHTML(E.rij, E.cur)}</div></div>`;
  }
  if (S.scherm === 'tabel') {
    const T = S.tbl;
    if (T.fase === 'setup') {
      const veld = (r, w) => T.rij === r && T.buf != null ? esc(T.buf.replace('-', '−')) + CUR : (T.rij === r ? `<span class="knip">${esc(fmtKort(w))}</span>` : esc(fmtKort(w)));
      return indicatoren() + `<div class="ti-lijnen"><div class="ti-r">Start=${veld(0, T.start)}</div><div class="ti-r">Step=${veld(1, T.stap)}</div>` +
        `<div class="ti-r"><span class="${T.auto ? 'inv' : ''}${T.rij === 2 && T.auto ? ' knip' : ''}">Auto</span> <span class="${!T.auto ? 'inv' : ''}${T.rij === 2 && !T.auto ? ' knip' : ''}">Ask-<i>x</i></span></div><div class="ti-r"><span class="${T.rij === 3 ? 'inv knip' : ''}">OK</span></div></div>`;
    }
    const xs = T.auto ? [0, 1, 2].map(i => T.x0 + i * T.stap) : [0, 1, 2].map(i => T.askx[i]);
    const rijen = xs.map((x, i) => {
      const h = x == null ? null : tabelWaarde(x), y = h ? uitkomstHTML(h) : x == null ? '' : 'ERROR';
      const xs_ = x == null ? (T.sel === i && T.buf ? esc(T.buf) + CUR : '') : getalHTML(x);
      return `<div class="ti-tr"><span class="${T.sel === i && T.kol === 0 ? 'inv' : ''}">${xs_}</span><span class="${T.sel === i && T.kol === 1 ? 'inv' : ''}">${y}</span></div>`;
    }).join('');
    const sx = xs[T.sel], onder = T.kol === 0 ? `<i>x</i>=${sx == null ? '' : getalHTML(sx)}` : (() => { const h = sx == null ? null : tabelWaarde(sx); return 'y=' + (h ? uitkomstHTML(h) : ''); })();
    return indicatoren('▴▾') + `<div class="ti-lijnen ti-tabel"><div class="ti-tr ti-kop"><span><i>x</i></span><span><i>f</i>(<i>x</i>)</span></div>${rijen}<div class="ti-r ti-onder">${onder}</div></div>`;
  }
  if (S.scherm === 'data') {
    const P = S.dataPos, rij = r => ['L1', 'L2', 'L3'].map((L, k) => { const v = S.lijst[L][r]; const sel = P.k === k && P.r === r; return `<span class="${sel ? 'inv' : ''}">${sel && P.buf != null ? esc(P.buf) : v === undefined ? (sel ? '&nbsp;' : '') : esc(fmtKort(v))}</span>`; }).join('');
    const kop = ['L1', 'L2', 'L3'].map(L => `<span>${L}${S.formule[L] ? '<small>⨍</small>' : ''}</span>`).join('');
    const L = 'L' + (P.k + 1), w = S.lijst[L][P.r];
    return indicatoren() + `<div class="ti-lijnen ti-data"><div class="ti-tr ti-kop">${kop}</div>${[0, 1, 2].map(i => `<div class="ti-tr">${rij(P.top + i)}</div>`).join('')}<div class="ti-r ti-onder">${L}(${P.r + 1})=${P.buf != null ? esc(P.buf) + CUR : w === undefined ? '' : esc(fmtKort(w))}</div></div>`;
  }
  if (S.scherm === 'statin') {
    const I = S.statInst, R = statInRijen();
    return indicatoren() + `<div class="ti-lijnen"><div class="ti-r">${I.soort}-Var Stats</div>` + R.map((r, j) => r[2] ? `<div class="ti-r">${r[0]}: ${r[2].map(o => `<span class="${I[r[1]] === o ? 'inv' : ''}${I.rij === j && I[r[1]] === o ? ' knip' : ''}">${o}</span>`).join(' ')}</div>` : `<div class="ti-r"><span class="${I.rij === j ? 'inv knip' : ''}">CALC</span></div>`).join('') + '</div>';
  }
  if (S.scherm === 'statuit') {
    const R = S.stat.rijen, top = Math.max(0, Math.min(S.statSel - 1, R.length - 3));
    return indicatoren((top > 0 ? '▴' : '') + (top + 3 < R.length ? '▾' : '')) + `<div class="ti-lijnen"><div class="ti-r">${S.stat.soort}-Var:${S.statInst.soort === 1 ? S.statInst.data + ',' + S.statInst.frq : S.statInst.x + ',' + S.statInst.y}</div>` +
      R.slice(top, top + 3).map((r, j) => `<div class="ti-r"><span class="${top + j === S.statSel ? 'inv' : ''}">${top + j + 1}:</span>${esc(r[0])}=${isFinite(r[1]) ? getalHTML(r[1]) : 'Error'}</div>`).join('') + '</div>';
  }
  // hoofdscherm: geschiedenis met de invoer links en de uitkomst rechts, onderaan de invoerregel
  const n = S.hist.length;
  let h = '';
  S.hist.forEach((it, j) => {
    const terug = n - 1 - j, selIn = S.hsel === terug * 2 + 1, selUit = S.hsel === terug * 2;
    h += `<div class="ti-r ti-in"><span class="${selIn ? 'inv' : ''}">${rijHTML(it.inv, null)}</span></div><div class="ti-r ti-uit-r"><span class="${selUit ? 'inv' : ''}">${uitkomstHTML(it)}</span></div>`;
  });
  h += `<div class="ti-r ti-in ti-nu">${S.K && S.K.bezig ? '' : ''}${rijHTML(thuis.rij, S.hsel >= 0 ? null : thuis.cur)}</div>`;
  return indicatoren(n ? '▴' : '') + `<div class="ti-lijnen ti-thuis">${h}</div>`;
}
let tekenT = 0;
function teken() {
  const el = $('tiLcd'); if (!el) return;
  el.style.setProperty('--ti-c', String(S.contrast));
  el.classList.toggle('uit', !S.aan);
  el.innerHTML = scherm();
  // de invoer en uitkomsten die niet passen schuiven omhoog; een lange regel schuift opzij zodat de cursor te zien is
  const l = el.querySelector('.ti-thuis');
  if (l) {
    l.scrollTop = l.scrollHeight;
    const sel = l.querySelector('.inv'); if (sel) sel.scrollIntoView({ block: 'nearest' });
    const top = l.getBoundingClientRect().top;   // een regel die er maar half op past niet tonen, zoals op het echte scherm
    l.querySelectorAll('.ti-r').forEach(r => r.classList.toggle('half', r.getBoundingClientRect().top < top - 1));
  }
  el.querySelectorAll('.ti-r').forEach(r => { const c = r.querySelector('.cur'); if (c && r.scrollWidth > r.clientWidth) r.scrollLeft = Math.max(0, c.offsetLeft - r.clientWidth * 0.7); });
  $('tiPad').querySelector('[data-t="2nd"]').classList.toggle('aan', S.tweede);
  clearTimeout(tekenT);
}

/* ---------- venster, maat en invoer ---------- */
function maak() {
  if ($('tiDlg')) return;
  const d = document.createElement('dialog'); d.id = 'tiDlg'; d.className = 'grdlg tidlg';
  d.innerHTML = `<div class="dkop"><h2 title="Ook met je eigen toetsenbord: cijfers, + − * / ^ ( ), Enter, Backspace, pijltjes, Esc">Rekenmachine</h2><button class="ik" id="tiBord" title="Op het bord: wat nu op het scherm staat als plaatje"><svg viewBox="0 0 24 24"><path d="M12 3v11"/><path d="M7.5 9.5L12 14l4.5-4.5"/><path d="M4 14.5v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></button><button class="ik" data-sluit title="Sluiten"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="grbody">
    <div class="grrij tirij"><div class="tihuls" id="tiHuls"><div class="tipad" id="tiPad">${padHTML()}</div></div><div class="tilcdhuls" id="tiLcdHuls"><div class="ti-lcd" id="tiLcd"></div></div></div></div>`;
  document.body.appendChild(d);
  d.querySelector('[data-sluit]').addEventListener('click', () => d.close());
  const pad = $('tiPad');
  let ingedrukt = null;
  pad.addEventListener('pointerdown', e => { const b = e.target.closest('[data-t]'); if (!b) return; e.preventDefault(); ingedrukt = b; b.classList.add('in'); druk(b.dataset.t); });
  const los = () => { if (ingedrukt) ingedrukt.classList.remove('in'); ingedrukt = null; };
  pad.addEventListener('pointerup', los); pad.addEventListener('pointercancel', los); pad.addEventListener('pointerleave', los);
  $('tiBord').addEventListener('click', naarBord);
  d.addEventListener('keydown', toetsenbord);
  window.addEventListener('resize', () => { if (d.open) maat(); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (d.open) maat(); });
}
const TOETSENBORD = { '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '.': 'dot', ',': 'dot', '+': 'plus', '-': 'min', '*': 'mul', 'x': 'var', '/': 'nd', ':': 'div',
  '^': 'pow', '(': 'lp', ')': 'rp', 'Enter': 'enter', '=': 'enter', 'Backspace': 'del', 'Delete': 'del', 'Escape': 'clear', 'ArrowUp': 'up', 'ArrowDown': 'down', 'ArrowLeft': 'left', 'ArrowRight': 'right', 'p': 'pi', 's': 'sin', 'c': 'cos', 't': 'tan', 'l': 'ln', 'g': 'log', '!': null };
function toetsenbord(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') { e.preventDefault(); druk('clear'); return; }
  if (e.key === '!') { e.preventDefault(); if (S.scherm === 'home') { voeg('!'); teken(); } return; }
  if (e.key === 'r') { e.preventDefault(); S.tweede = true; druk('sq'); return; }
  const t = TOETSENBORD[e.key]; if (!t) return;
  e.preventDefault(); druk(t);
  const b = $('tiPad').querySelector(`[data-t="${t}"]`); if (b) { b.classList.add('in'); setTimeout(() => b.classList.remove('in'), 120); }
}
function maat() {
  const d = $('tiDlg'); if (!d.open) return;
  const pad = $('tiPad'), huls = $('tiHuls'), lh = $('tiLcdHuls'), rij = huls.parentElement;
  const vb = window.visualViewport, vw = vb ? vb.width : innerWidth, vh = (vb ? vb.height : innerHeight) - (typeof wcoHoog === 'function' ? wcoHoog() : 0);
  const tel = typeof duoVoor === 'function' && duoVoor() || vw < 700 || (vb ? vb.height : innerHeight) < 500; d.classList.toggle('telti', tel);
  const voor = typeof duoVoor === 'function' && duoVoor(); d.classList.toggle('voor', voor); const uit = voor && duoOpen(); d.classList.toggle('uitst', uit); d.classList.toggle('staand', voor && vh >= vw);   // voorscherm van de iPhone Duo: zonder balk, de knoppen rechts onder de klok
  pad.style.transform = 'none'; huls.style.width = huls.style.height = ''; lh.style.width = lh.style.height = '';
  const w0 = pad.offsetWidth, h0 = pad.offsetHeight;
  const cs = getComputedStyle(d), overig = voor ? (uit ? vh >= vw ? 74 : 24 : 12) + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) : d.querySelector('.dkop').offsetHeight + (tel ? 22 : 84);   // kop en marges
  const H = Math.max(200, Math.min(vh - (tel ? 0 : vh * 0.06), 900) - overig - 6);
  const W = Math.max(240, Math.min(vw - (tel ? 8 : vw * 0.04), 1400) - (uit ? 114 : voor ? 82 : 40));
  // altijd zoals de echte rekenmachine: het scherm boven het toetsenbord, even breed, ook als het apparaat liggend wordt gebruikt
  rij.classList.add('staand');
  const sc = Math.min(W / w0, (H - 12) / (h0 + 0.46 * w0)), LW = w0 * sc, LH = LW * 0.46;
  pad.style.transform = `scale(${sc.toFixed(4)})`; huls.style.width = w0 * sc + 'px'; huls.style.height = h0 * sc + 'px';
  lh.style.width = LW + 'px'; lh.style.height = LH + 'px'; lh.style.padding = tel ? '' : (LW * 0.07).toFixed(1) + 'px';
  d.style.width = tel ? '' : Math.max(246, Math.ceil(w0 * sc) + 40) + 'px';   // het venster past om de rekenmachine heen
  $('tiLcd').style.fontSize = (LH / 7.4) + 'px';
  if (voor) voorKnoppen(d, pad.querySelector('[data-t="clear"]'), pad.querySelector('[data-t="mul"]'), $('tiBord'));
  teken();
}
async function naarBord() {
  const el = $('tiLcd');
  try {
    if (!window.modernScreenshot) await window.laadScript('modern-screenshot.js');
    el.classList.add('foto');
    const url = await modernScreenshot.domToPng(el, { scale: 2, backgroundColor: '#c9d3b6' });
    el.classList.remove('foto');
    const im = new Image(); im.onload = () => { $('tiDlg').close(); window.plaatsBeeld(url, im.width, im.height, 0.45); window.melding && window.melding('Het scherm staat op het bord: sleep het om te verplaatsen, trek aan het vierkantje voor groter of kleiner.'); }; im.src = url;
  } catch (e) { el.classList.remove('foto'); window.melding && window.melding('Het scherm kon niet op het bord gezet worden.'); }
}
function openTI() {
  maak();
  const d = $('tiDlg');
  if (!d.open) d.showModal();
  if (S.scherm === 'fout') S.scherm = 'home';
  requestAnimationFrame(() => { maat(); d.focus(); });
}
laad();
window.TI30 = { open: openTI, druk, _S: S, _veld: () => E };
})();
