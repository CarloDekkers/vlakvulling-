/* zoek-en-vervang alleen waar het teken ervoor niet aan 'voor' voldoet (zonder lookbehind, voor oudere Safari) */
const lmNietNa = (s, re, voor, v) => s.replace(re, (...a) => { const i = a[a.length - 2], t = a[a.length - 1]; return voor.test(t[i - 1] || '') ? a[0] : v(...a); });
/* De LOGO-machine van Simon programmeert.
   Gedeeld door de programmeeromgeving (logo.html) en de app (index.html: lessen, Help en Nakijken).
   Werkt zoals Programmeren in LOGO (logo-programmeren.nl): dezelfde opdrachten, afkortingen en rekenfuncties.
   De pagina mag logoSimon vullen met het plaatje van Simon voor logoTeken. */
const f2 = v => +v.toFixed(2);
let logoSimon = '';
const LKLEUR = { ZWART: '#000000', WIT: '#FFFFFF', BLAUW: '#0000FF', GROEN: '#00FF00', CYAAN: '#00FFFF', ROOD: '#FF0000', ORANJE: '#FF8000', PAARS: '#FF00FF', BRUIN: '#A06000', GEEL: '#FFFF00', GRIJS: '#A0A0A0',
  DONKERBLAUW: '#000080', DONKERGROEN: '#008000', DONKERCYAAN: '#008080', DONKERROOD: '#800000', DONKERPAARS: '#800080', DONKERGRIJS: '#808080', DONKERBRUIN: '#604000', DONKERGEEL: '#808000' };
// alle afkortingen, zoals in Programmeren in LOGO
const LAFK = { VU: 'VOORUIT', AU: 'ACHTERUIT', RS: 'RECHTS', LS: 'LINKS', PK: 'PENKLEUR', PD: 'PENDIKTE', PO: 'PENOP', PN: 'PENNEER', HH: 'HERHAAL', LR: 'LEER',
  AG: 'ACHTERGROND', XA: 'ASSENAAN', XU: 'ASSENUIT', AS: 'ALS', AD: 'ANDERS', BV: 'BEGINVORM', DO: 'DOE', ED: 'EIND', EA: 'EINDALS', EV: 'EINDVORM', GD: 'GEEFDOOR',
  LN: 'LOOPNAAR', BR: 'BERICHT', NB: 'NAARBEGIN', PE: 'PEN', RI: 'RICHTING', RN: 'RICHTINGNAAR', SF: 'SCHRIJF', SP: 'STOP', TA: 'TURTLEAAN', TU: 'TURTLEUIT',
  VG: 'VRAAG', VK: 'VULKLEUR', WA: 'WACHT', WT: 'WISTEKENING', ZL: 'ZETLETTER', ZT: 'ZETTURTLE', ZX: 'ZETX', ZY: 'ZETY', ZG: 'ZOLANG',
  CI: 'CIRKEL', BO: 'BOOG' };
const LKW = ['VOORUIT', 'ACHTERUIT', 'RECHTS', 'LINKS', 'PENKLEUR', 'PENDIKTE', 'VULKLEUR', 'BEGINVORM', 'EINDVORM', 'ACHTERGROND', 'PENOP', 'PENNEER', 'PEN', 'LEER', 'EIND', 'HERHAAL', 'DOE',
  'WISTEKENING', 'TURTLEUIT', 'TURTLEAAN', 'SCHRIJF', 'ZETLETTER', 'ZETTURTLE', 'ALS', 'ANDERS', 'EINDALS',
  'ZOLANG', 'RICHTING', 'RICHTINGNAAR', 'ZETX', 'ZETY', 'LOOPNAAR', 'NAARBEGIN', 'ASSENAAN', 'ASSENUIT', 'WACHT', 'STOP', 'VRAAG', 'BERICHT', 'GEEFDOOR',
  'CIRKEL', 'BOOG', 'VUL'];
const LF = { sqrt: Math.sqrt, cos: Math.cos, sin: Math.sin, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, abs: Math.abs, int: Math.trunc, round: Math.round,
  rad: d => d * Math.PI / 180, deg: r => r * 180 / Math.PI, rnd: x => Math.random() * x };
const LFN = 'sqrt|cos|sin|tan|asin|acos|atan|abs|int|round|rad|deg|rnd';
const LFONT = { handschrift: "'Segoe Script','Bradley Hand','Comic Sans MS',cursive", gothic: "'Old English Text MT','UnifrakturMaguntia',serif", typemachine: "'Courier New',monospace",
  horror: "'Chiller','Papyrus',fantasy", dik: "'Arial Black','Arial',sans-serif", future: "'Futura','Century Gothic','Trebuchet MS',sans-serif", arcade: "'Press Start 2P','Courier New',monospace",
  cartoon: "'Comic Sans MS','Chalkboard SE',cursive", graffiti: "'Impact','Haettenschweiler',sans-serif", aanelkaar: "'Brush Script MT','Snell Roundhand',cursive" };
const getal = v => typeof v === 'string' ? v : (Math.round(v * 10) / 10).toString().replace('.', ',');
// splitst op komma's, maar niet binnen haakjes of tussen aanhalingstekens
function logoSplits(a) { const o = []; let d = 0, q = false, b = ''; for (let i = 0; i < a.length; i++) { const ch = a[i];
    if (q && ch === '\\') { b += ch + (a[++i] ?? ''); continue; } if (ch === '"') q = !q;
    if (!q && ch === '(') d++; if (!q && ch === ')') d--; if (ch === ',' && !d && !q) { o.push(b.trim()); b = ''; } else b += ch; }
  if (b.trim()) o.push(b.trim()); return o; }
let logoMis = null;   // bij het nakijken: variabelen die nog geen waarde hebben
const logoVerborgen = (o, k, v) => Object.defineProperty(o, k, { value: v, writable: true });
// waarde van een variabele, ook de speciale $turtleX, $turtleY en $turtleHoek
function logoVar(n, env) { const t = env.__t, l = n.toLowerCase();
  if (t && l === 'turtlex') return f2(t.x); if (t && l === 'turtley') return f2(t.y); if (t && l === 'turtlehoek') return ((f2(t.h) % 360) + 360) % 360;
  if (env[n] === undefined && logoMis) logoMis.push(n); return env[n] ?? 0; }
// tekst tussen aanhalingstekens: variabelen invullen, en \" \$ \\ als gewone tekens
function logoTekst(s, env) { let o = ''; for (let i = 0; i < s.length; i++) { const ch = s[i];
    if (ch === '\\') { o += s[++i] ?? ''; continue; }
    if (ch === '$') { const m = s.slice(i + 1).match(/^\w+/); if (m) { o += getal(logoVar(m[0], env)); i += m[0].length; continue; } }
    o += ch; } return o; }
function logoWaarde(x, env) {
  let js = '', i = 0; x = String(x);
  while (i < x.length) {
    if (x[i] === '"') { let j = i + 1, s = ''; while (j < x.length && x[j] !== '"') { if (x[j] === '\\') { s += x[j] + (x[j + 1] ?? ''); j += 2; } else s += x[j++]; }
      js += JSON.stringify(logoTekst(s, env)); i = j + 1; continue; }
    let j = i; while (j < x.length && x[j] !== '"') j++;
    // eerst de woorden (kleuren, OPTEKENING, rekenfuncties), daarna pas de variabelen invullen
    let t = x.slice(i, j);   // 'geen letter ervoor' zonder lookbehind: oudere Safari kent (?<! niet
    t = lmNietNa(t, /OPTEKENING\s*\(\s*([A-Za-z]+)\s*\)/gi, /[\w$]/, (m, k) => `F.op('${k.toUpperCase()}')`);
    t = lmNietNa(t, /OPTEKENING\b/gi, /[\w$]/, () => 'F.op()');
    t = lmNietNa(t, new RegExp(`(${LFN})\\b`, 'gi'), /[\w$.']/, f => 'F.' + f.toLowerCase());
    t = lmNietNa(t, new RegExp(`(${Object.keys(LKLEUR).join('|')})\\b(?!')`, 'gi'), /[\w$']/, k => `'${k.toUpperCase()}'`);
    js += t.replace(/\$(\w+)/g, (m, n) => { const v = logoVar(n, env); return typeof v === 'string' ? JSON.stringify(v) : '(' + v + ')'; });
    i = j; }
  const F = { ...LF, op: k => logoOpTekening(env.__t, k) };
  return Function('F', '"use strict";return (' + js + ')')(F);
}
function logoVoorw(a, env) { return logoWaarde(a.replace(/<>/g, '!=').replace(/([^<>!=])=(?!=)/g, '$1==').replace(/\bEN\b/gi, '&&').replace(/\bOF\b/gi, '||').replace(/\bNIET\b/gi, '!'), env); }
// PENKLEUR WILLEKEURIG: Simon kiest zelf een vrolijke kleur
const LWILLEKEURIG = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#00ACC1', '#1E88E5', '#8E24AA', '#D81B60', '#6D4C41', '#7CB342', '#3949AB', '#F4511E'];
const logoIsWillekeurig = a => String(a).trim().toUpperCase() === 'WILLEKEURIG';
function logoKleur(a, env) { if (logoIsWillekeurig(a)) return LWILLEKEURIG[Math.floor(Math.random() * LWILLEKEURIG.length)];
  if (LKLEUR[a.trim().toUpperCase()]) return LKLEUR[a.trim().toUpperCase()];
  const d = logoSplits(a).map(v => logoWaarde(v, env));
  if (d.length === 1 && typeof d[0] === 'string' && LKLEUR[d[0].toUpperCase()]) return LKLEUR[d[0].toUpperCase()];
  return d.length === 3 ? `rgb(${d.map(v => Math.max(0, Math.min(255, Math.round(+v || 0)))).join(',')})` : '#000000'; }
const logoRGB = k => { if (!k) return null; if (k[0] === '#') return [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)); const m = k.match(/\d+/g); return m ? m.slice(0, 3).map(Number) : null; };

// CIRKEL en BOOG: Simon loopt een boog van 'hoek' graden met straal r (positief = bocht naar rechts, negatief = naar links).
// Geeft de punten na elk stukje (van 5 graden of minder) en de richting aan het eind.
function logoBoog(x, y, h, hoek, r) { r = Math.abs(+r || 0); hoek = +hoek || 0;
  const n = Math.max(2, Math.ceil(Math.abs(hoek) / 5)), dh = hoek / n, l = 2 * r * Math.sin(Math.abs(dh) * Math.PI / 360), pts = [];
  for (let i = 0; i < n; i++) { h += dh / 2; x += l * Math.sin(h * Math.PI / 180); y += l * Math.cos(h * Math.PI / 180); h += dh / 2; pts.push([x, y]); }
  return { pts, h }; }
/* ---------- Simon bijhouden tijdens het uitvoeren: plek, richting en wat er al getekend is ---------- */
// staat Simon op (of vlak naast) een getekende lijn? Dan weet VUL niet welk vlak bedoeld is.
function logoOpLijn(t) { if (!t) return false;
  return t.lijnen.some(([a, b, c, d, , w]) => { const dx = c - a, dy = d - b, l = dx * dx + dy * dy, u = l ? Math.max(0, Math.min(1, ((t.x - a) * dx + (t.y - b) * dy) / l)) : 0;
    return Math.hypot(t.x - a - u * dx, t.y - b - u * dy) <= (+w || 1) / 2 + 1.5; }); }
const logoNieuweT = () => ({ x: 0, y: 0, h: 0, pen: true, pk: '#000000', pd: 1, vk: '#FFFFFF', vorm: null, lijnen: [], vlakken: [], stop: false, antwoord: undefined });
function logoTZet(t, s) {   // past de stap s toe op de bijgehouden Simon t
  if (s.c === 'VOORUIT' || s.c === 'ACHTERUIT') { let nx, ny;
    if (s.naar) [nx, ny] = s.naar; else { const d = s.c === 'VOORUIT' ? s.v : -s.v; nx = t.x + d * Math.sin(t.h * Math.PI / 180); ny = t.y + d * Math.cos(t.h * Math.PI / 180); }
    if (t.pen) t.lijnen.push([t.x, t.y, nx, ny, t.pk, t.pd]); t.x = nx; t.y = ny; if (t.vorm) t.vorm.push([nx, ny]); }
  else if (s.c === 'BOOG') { const b = logoBoog(t.x, t.y, t.h, s.v, s.r);
    for (const [nx, ny] of b.pts) { if (t.pen) t.lijnen.push([t.x, t.y, nx, ny, t.pk, t.pd]); t.x = nx; t.y = ny; if (t.vorm) t.vorm.push([nx, ny]); } t.h = b.h; }
  else if (s.c === 'RECHTS') t.h += s.v; else if (s.c === 'LINKS') t.h -= s.v;
  else if (s.c === 'ZETTURTLE') [t.x = t.x, t.y = t.y, t.h = t.h] = s.v;
  else if (s.c === 'PENOP') t.pen = false; else if (s.c === 'PENNEER') t.pen = true;
  else if (s.c === 'PENKLEUR') t.pk = s.kleur; else if (s.c === 'PENDIKTE') t.pd = s.v; else if (s.c === 'PEN') { t.pk = s.kleur; if (s.v != null) t.pd = s.v; }
  else if (s.c === 'VULKLEUR') t.vk = s.kleur; else if (s.c === 'BEGINVORM') t.vorm = [[t.x, t.y]];
  else if (s.c === 'EINDVORM' && t.vorm) { t.vlakken.push([t.vorm, t.vk, t.lijnen.length]); t.vorm = null; }
  else if (s.c === 'WISTEKENING') { const n = logoNieuweT(); for (const k of ['x', 'y', 'h', 'pen', 'pk', 'pd', 'vk', 'vorm', 'lijnen', 'vlakken']) t[k] = n[k]; }
}
function logoOpTekening(t, kleur) {   // 1 als Simon op de tekening staat (of op die kleur), anders 0
  if (!t) return 0; const p = [t.x, t.y]; let boven = null;
  const opLijn = ([a, b, c, d, , w]) => { const dx = c - a, dy = d - b, l = dx * dx + dy * dy, u = l ? Math.max(0, Math.min(1, ((p[0] - a) * dx + (p[1] - b) * dy) / l)) : 0;
    return Math.hypot(p[0] - a - u * dx, p[1] - b - u * dy) <= Math.max(0.75, w / 2); };
  const inVlak = pts => { let in_ = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) in_ = !in_; } return in_; };
  // net als in Programmeren in LOGO: met de pen neer staat Simon altijd op zijn eigen lijn
  const L = t.lijnen, opLijnI = i => opLijn(L[i]);
  let li = 0;   // zelfde volgorde als het tekenen: elk vlak komt onder zijn eigen lijnen
  for (const [pts, k, n] of t.vlakken) { while (li < n - (pts.length - 1)) { if (opLijnI(li)) boven = L[li][4]; li++; } if (inVlak(pts)) boven = k; }
  while (li < L.length) { if (opLijnI(li)) boven = L[li][4]; li++; }
  if (!kleur) return boven ? 1 : 0;
  const a = logoRGB(boven), b = logoRGB(LKLEUR[kleur]); return a && b && a.every((v, i) => Math.abs(v - b[i]) < 2) ? 1 : 0;
}

function logoKleurCode(r) {
  const m = r.match(/^(\s*)(\S+)\s*(.*)$/); if (!m) return '&nbsp;';
  const [, ins, c, a] = m, sp = ins.replace(/ /g, '&nbsp;'), C = c.toUpperCase();
  if (c.startsWith("'")) return `${sp}<span class="gt">${r.trim()}</span>`;
  if (c.startsWith('$')) return sp + r.trim().split(/("(?:[^"\\]|\\.)*"|\$\w+)/).map(t => t[0] === '$' ? `<span class="var">${t}</span>` : t[0] === '"' ? `<span class="tx">${t}</span>` : t ? `<span class="gt">${t}</span>` : '').join('');
  const kw = /^[A-Za-z]+$/.test(c) && (LAFK[C] || LKW.includes(C));
  const arg = !a ? '' : ' ' + a.split(/("(?:[^"\\]|\\.)*"|\$\w+|,)/).map(t => !t ? '' : t[0] === '"' ? `<span class="tx">${t}</span>` : t[0] === '$' ? `<span class="var">${t}</span>` : t === ',' ? ',' : LKLEUR[t.trim().toUpperCase()] || logoIsWillekeurig(t) ? `<span class="kl">${t}</span>` : `<span class="gt">${t}</span>`).join('');
  if (C === 'LEER' || C === 'LR') { const [nm, ...rest] = a.split(/\s+/); return `${sp}<b>${c}</b> <span class="proc">${nm}</span>${rest.length ? ' ' + rest.join(' ').split(/(\$\w+|,)/).map(t => t[0] === '$' ? `<span class="var">${t}</span>` : t).join('') : ''}`; }
  return kw ? `${sp}<b>${c}</b>${arg}` : `${sp}<span class="proc">${c}</span>${arg}`;
}
function logoUitleg(c, a, v) {
  const x = /[$*/()]/.test(a) ? ` <small>(${a} = ${getal(v)})</small>` : '', ba = logoSplits(a || '');
  if (logoIsWillekeurig(a || '') && ['PENKLEUR', 'VULKLEUR', 'ACHTERGROND', 'PEN'].includes(c)) return { PENKLEUR: 'Simon kiest zelf een kleur voor zijn pen. Elke keer een verrassing!', VULKLEUR: 'Simon kiest zelf een vulkleur. Elke keer een verrassing!', ACHTERGROND: 'Simon kiest zelf een kleur voor de achtergrond.', PEN: 'Simon kiest zelf een kleur voor zijn pen.' }[c];
  return { VUL: v === 'lijn' ? 'Simon staat precies op een lijn. Welk vlak bedoel je? Hij kleurt niets.' : !a || !a.trim() ? 'Simon giet verf in het vlak waar hij staat, met de vulkleur.' : logoIsWillekeurig(a) ? 'Simon giet verf in het vlak waar hij staat. Hij kiest zelf de kleur!' : `Simon giet verf in het vlak waar hij staat, in de kleur ${logoSplits(a).length === 3 ? a : a.toLowerCase()}.`,
    CIRKEL: `Simon loopt een rondje: een cirkel met straal ${ba[0] || ''}. Hij komt weer uit waar hij begon.`,
    BOOG: `Simon loopt een boog van ${ba[0] || ''} graden met straal ${ba[1] || ''}${/^\s*-/.test(ba[0] || '') ? ', met een bocht naar links' : ''}.`, VOORUIT: `Simon loopt ${getal(v)} stappen vooruit.${x}`, ACHTERUIT: `Simon loopt ${getal(v)} stappen achteruit.${x}`, RECHTS: `Simon draait ${getal(v)} graden naar rechts.${x}`,
    LINKS: `Simon draait ${getal(v)} graden naar links.${x}`, PENKLEUR: `Vanaf nu tekent Simon in ${a.toLowerCase()}.`, PENDIKTE: `De lijn wordt ${getal(v)} dik.`,
    VULKLEUR: `De vorm krijgt straks de vulkleur ${a.toLowerCase()}.`, BEGINVORM: 'Simon onthoudt vanaf hier de vorm die hij loopt.', EINDVORM: 'De vorm is klaar en wordt gevuld met de vulkleur.',
    ACHTERGROND: `De achtergrond wordt ${a.toLowerCase()}.`, WISTEKENING: 'De tekening wordt helemaal leeg gemaakt en Simon begint weer in het midden.', TURTLEUIT: 'Simon wordt onzichtbaar. Hij tekent nog wel.', TURTLEAAN: 'Simon is weer zichtbaar.',
    SCHRIJF: `Simon schrijft ${a} in de richting waarin hij kijkt.`, ZETLETTER: 'De letters krijgen een ander lettertype en een andere grootte.',
    PEN: `Simon krijgt een nieuwe pen: andere kleur${v != null ? ' en dikte ' + getal(v) : ''}.`, PENOP: 'De pen gaat omhoog: Simon loopt zonder te tekenen.', PENNEER: 'De pen gaat weer neer: Simon tekent weer.',
    RICHTING: `Simon draait zich naar ${a} graden.${x}`, RICHTINGNAAR: `Simon draait zich naar het punt ${a}.`, ZETX: `Simon wordt opgepakt en neergezet op x = ${a}.`, ZETY: `Simon wordt opgepakt en neergezet op y = ${a}.`,
    LOOPNAAR: `Simon loopt naar het punt ${a}.`, NAARBEGIN: 'Simon gaat terug naar het midden en kijkt weer omhoog.', ASSENAAN: 'De assen worden zichtbaar.', ASSENUIT: 'De assen gaan weer weg.',
    WACHT: `Simon wacht ${getal(v)} milliseconden.`, ZETTURTLE: `Simon wordt opgepakt en neergezet op ${a}.` }[c] || '';
}
function logoOntleed(code) {
  const R = code.split('\n').map((r, i) => { const t = r.trim(); if (!t || t.startsWith("'")) return { i }; const m = t.match(/^(\S+)\s*(.*)$/); const c = m[1]; const C = c.toUpperCase(); return { i, c: LAFK[C] || (LKW.includes(C) ? C : c), a: m[2] }; });
  const procs = {}; for (let k = 0; k < R.length; k++) if (R[k].c === 'LEER') { const [nm, ...rest] = R[k].a.split(/\s+/); let e = k + 1; while (e < R.length && R[e].c !== 'EIND') e++;
    procs[nm.toLowerCase()] = { nm, par: logoSplits(rest.join(' ')).map(p => p.replace('$', '')), s: k, e }; }
  return { R, procs, lijn: code.split('\n').map(r => r.trim()) };
}
const logoEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// zoekt de DOE die bij een HERHAAL of ZOLANG hoort
function logoDoe(P, k, b) { let d = 1, e = k + 1; for (; e < b; e++) { const c = P.R[e].c; if (c === 'HERHAAL' || c === 'ZOLANG') d++; if (c === 'DOE' && !--d) break; } return e; }
function* logoLoop(P, a, b, env) {
  if (!env.__t) logoVerborgen(env, '__t', logoNieuweT());
  const t = env.__t;
  function* stap(s) { logoTZet(t, s); yield s; }
  for (let k = a; k < b; k++) { if (t.stop) return; const r = P.R[k]; if (!r.c) continue;
    if (r.c === 'LEER') { const p = P.procs[r.a.split(/\s+/)[0].toLowerCase()]; yield { env, i: k, info: `Simon leert de nieuwe opdracht <b>${p.nm}</b>${p.par.length ? ' met ' + p.par.map(q => '$' + q).join(' en ') : ''}. Hij tekent nog niets.` }; k = p.e; continue; }
    if (r.c === 'EIND' || r.c === 'DOE' || r.c === 'ANDERS' || r.c === 'EINDALS') continue;
    if (r.c === 'ALS') { let d = 1, e = k + 1, an = -1; for (; e < b; e++) { const c = P.R[e].c; if (c === 'ALS') d++; else if (c === 'ANDERS' && d === 1) an = e; else if (c === 'EINDALS' && !--d) break; }
      const w = !!logoVoorw(r.a, env);
      yield { env, i: k, info: `<b>ALS ${logoEsc(r.a)}</b>: dat is ${w ? '<b>waar</b>' : '<b>niet waar</b>'}${w ? '.' : an >= 0 ? ', dus Simon gaat naar ANDERS.' : ', dus Simon slaat dit over.'}` };
      if (w) yield* logoLoop(P, k + 1, an < 0 ? e : an, env); else if (an >= 0) yield* logoLoop(P, an + 1, e, env);
      k = e; continue; }
    { const m = (P.lijn[k] || '').match(/^\$(\w+)\s*=\s*(.+)$/);   // toewijzing, bijvoorbeeld $lengte = $lengte*0.5
      if (m) { const oud = env[m[1]], v = logoWaarde(m[2], env); env[m[1]] = v;
        yield { env, i: k, info: oud === undefined ? `<b>$${m[1]}</b> krijgt de waarde <b>${logoEsc(getal(v))}</b>.` : `<b>$${m[1]}</b> was ${logoEsc(getal(oud))} en wordt nu <b>${logoEsc(getal(v))}</b>.` }; continue; } }
    if (r.c === 'HERHAAL') { const n = Math.round(+logoWaarde(r.a, env) || 0), e = logoDoe(P, k, b);
      const oud = env.aantal;   // $aantal: de hoeveelste herhaling het is (in een HERHAAL in een HERHAAL telt de binnenste)
      for (let q = 1; q <= n && !t.stop; q++) { env.aantal = q; yield { env, i: k, info: `Herhaling ${q} van ${n}. <b>$aantal</b> is nu ${q}.` }; yield* logoLoop(P, k + 1, e, env); }
      if (oud === undefined) delete env.aantal; else env.aantal = oud; k = e; continue; }
    if (r.c === 'ZOLANG') { const e = logoDoe(P, k, b); let q = 0;
      while (!t.stop) { const w = !!logoVoorw(r.a, env);
        yield { env, i: k, info: `<b>ZOLANG ${logoEsc(r.a)}</b>: dat is ${w ? `<b>waar</b>, dus Simon doet het${q ? ' nog een keer' : ''}.` : '<b>niet waar</b>, dus Simon stopt met herhalen.'}` };
        if (!w) break; q++; yield* logoLoop(P, k + 1, e, env); }
      k = e; continue; }
    const p = P.procs[r.c.toLowerCase()];
    if (p) { const w = logoSplits(r.a).map(v => logoWaarde(v, env)), e2 = {}; logoVerborgen(e2, '__t', t); logoVerborgen(e2, '__ouder', env); p.par.forEach((q, j) => e2[q] = w[j]);
      yield { env: e2, i: k, info: `Simon voert <b>${p.nm}</b> uit${p.par.length ? ' met ' + p.par.map((q, j) => `$${q} = ${logoEsc(getal(w[j]))}`).join(' en ') : ''}.`, call: true };
      yield* logoLoop(P, p.s + 1, p.e, e2); if (t.stop) return; yield { env, klaar: true, i: p.e, info: `<b>${p.nm}</b> is klaar. Simon gaat verder.` }; continue; }
    const d = logoSplits(r.a), W = q => logoWaarde(q, env);
    if (r.c === 'STOP') { yield { env, i: k, info: '<b>STOP</b>: Simon stopt hier met het programma.' }; t.stop = true; return; }
    if (r.c === 'GEEFDOOR') { const n = (r.a.match(/\$(\w+)/) || [])[1]; if (n && env.__ouder) { env.__ouder[n] = env[n]; yield { env, i: k, info: `<b>$${n}</b> = ${logoEsc(getal(env[n] ?? 0))} gaat terug naar het programma dat deze procedure aanriep.` }; } continue; }
    if (r.c === 'VRAAG') { const vraag = d[0] ? String(W(d[0])) : '', n = ((d[1] || '').match(/\$(\w+)/) || [])[1];
      t.antwoord = undefined; yield { env, i: k, c: 'VRAAG', a: r.a, vraag, naam: n };
      let v = t.antwoord ?? ''; if (v !== '' && !isNaN(+String(v).replace(',', '.'))) v = +String(v).replace(',', '.');
      if (n) env[n] = v; yield { env, i: k, info: `Het antwoord <b>${logoEsc(getal(v))}</b> staat nu in <b>$${n}</b>.` }; continue; }
    if (r.c === 'BERICHT') { yield { env, i: k, c: 'BERICHT', a: r.a, tekst: String(W(r.a)) }; continue; }
    if (r.c === 'WACHT') { yield { env, i: k, c: 'WACHT', a: r.a, v: Math.max(0, +W(r.a) || 0) }; continue; }
    if (r.c === 'ASSENAAN' || r.c === 'ASSENUIT') { yield { env, i: k, c: r.c, a: r.a }; continue; }
    if (r.c === 'RICHTING' || r.c === 'RICHTINGNAAR') {   // wordt een draai, zodat je Simon ziet draaien
      let doel; if (r.c === 'RICHTING') doel = +W(r.a); else { const [x, y] = d.map(W); doel = Math.atan2(x - t.x, y - t.y) * 180 / Math.PI; }
      const v = ((doel - t.h) % 360 + 540) % 360 - 180; yield* stap({ env, i: k, c: 'RECHTS', naam: r.c, a: r.a, v }); continue; }
    if (r.c === 'ZETX' || r.c === 'ZETY' || r.c === 'NAARBEGIN') {
      const v = r.c === 'ZETX' ? [+W(r.a), t.y, t.h] : r.c === 'ZETY' ? [t.x, +W(r.a), t.h] : [0, 0, 0];
      yield* stap({ env, i: k, c: 'ZETTURTLE', naam: r.c, a: r.a, v }); continue; }
    if (r.c === 'LOOPNAAR') { const [x, y] = d.map(q => +W(q)); yield* stap({ env, i: k, c: 'VOORUIT', naam: 'LOOPNAAR', a: r.a, v: Math.hypot(x - t.x, y - t.y), naar: [x, y] }); continue; }
    if (r.c === 'WISTEKENING') { yield* stap({ env, i: k, c: 'WISTEKENING', a: r.a }); continue; }
    if (r.c === 'CIRKEL') { const v = +W(d[0]); yield* stap({ env, i: k, c: 'BOOG', naam: 'CIRKEL', a: r.a, v: v < 0 ? -360 : 360, r: v }); continue; }
    if (r.c === 'BOOG') { yield* stap({ env, i: k, c: 'BOOG', naam: 'BOOG', a: r.a, v: +W(d[0]), r: +W(d[1]) }); continue; }
    if (r.c === 'VUL') { yield { env, i: k, c: r.c, a: r.a, opLijn: logoOpLijn(t), kleur: r.a.trim() ? logoKleur(r.a, env) : null }; continue; }   // VUL, VUL GEEL of VUL 255, 128, 0
    if (r.c === 'PEN') { yield* stap({ env, i: k, c: r.c, a: r.a, kleur: logoKleur(d.slice(0, d.length >= 3 ? 3 : 1).join(', '), env), v: d.length === 2 ? +W(d[1]) : d[3] != null ? +W(d[3]) : null }); continue; }
    if (r.c === 'ZETTURTLE') { yield* stap({ env, i: k, c: r.c, a: r.a, v: d.map(q => +W(q)) }); continue; }
    if (r.c === 'ZETLETTER') { const f = d.length > 1 ? String(W(d[0])).toLowerCase() : ''; yield { env, i: k, c: r.c, a: r.a, v: d.length > 1 ? +W(d[1]) : d[0] && !/^"/.test(d[0]) ? +W(d[0]) : 20, font: LFONT[f] || 'Arial,sans-serif' }; continue; }
    if (r.c === 'SCHRIJF') { yield { env, i: k, c: r.c, a: r.a, tekst: r.a.trim() ? getal(W(r.a)) : '' }; continue; }
    const num = ['VOORUIT', 'ACHTERUIT', 'RECHTS', 'LINKS', 'PENDIKTE'].includes(r.c);
    yield* stap({ env, i: k, c: r.c, a: r.a, v: num ? +W(r.a) : null, kleur: ['PENKLEUR', 'VULKLEUR', 'ACHTERGROND'].includes(r.c) ? logoKleur(r.a, env) : null });
  }
}
function logoTeken(code) {   // tekent het eindresultaat van een programma als SVG (zonder animatie)
  const P = logoOntleed(code); let x = 0, y = 0, h = 0, pk = '#000000', pd = 1, vk = '#FFFFFF', bg = '#FFFFFF', pen = true, vorm = null;
  const lijnen = [], vlakken = [], teksten = []; let x0 = 0, x1 = 0, y0 = 0, y1 = 0, zicht = true, fs = 20, font = 'Arial,sans-serif', n = 0;
  try { for (const s of logoLoop(P, 0, P.R.length, {})) {
    if (++n > 300000) break; if (s.c === 'VRAAG') s.env.__t.antwoord = 100;   // geen leerling om te antwoorden: neem 100
    if (s.c === 'VOORUIT' || s.c === 'ACHTERUIT') { const d = s.c === 'VOORUIT' ? s.v : -s.v, [nx, ny] = s.naar || [x + d * Math.sin(h * Math.PI / 180), y + d * Math.cos(h * Math.PI / 180)];
      if (pen) lijnen.push([x, y, nx, ny, pk, pd]); x = nx; y = ny; if (vorm) vorm.push([x, y]);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    else if (s.c === 'BOOG') { const b = logoBoog(x, y, h, s.v, s.r);
      for (const [nx, ny] of b.pts) { if (pen) lijnen.push([x, y, nx, ny, pk, pd]); x = nx; y = ny; if (vorm) vorm.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } h = b.h; }
    else if (s.c === 'RECHTS') h += s.v; else if (s.c === 'LINKS') h -= s.v;
    else if (s.c === 'PENKLEUR') pk = s.kleur; else if (s.c === 'VULKLEUR') vk = s.kleur; else if (s.c === 'ACHTERGROND') bg = s.kleur;
    else if (s.c === 'PENDIKTE') pd = s.v; else if (s.c === 'PEN') { pk = s.kleur; if (s.v != null) pd = s.v; } else if (s.c === 'PENOP') pen = false; else if (s.c === 'PENNEER') pen = true;
    else if (s.c === 'WISTEKENING') { lijnen.length = 0; vlakken.length = 0; teksten.length = 0; x = y = h = 0; pk = '#000000'; pd = 1; vk = '#FFFFFF'; pen = true; vorm = null; }
    else if (s.c === 'TURTLEUIT') zicht = false; else if (s.c === 'TURTLEAAN') zicht = true;
    else if (s.c === 'ZETTURTLE') { [x = x, y = y, h = h] = s.v; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    else if (s.c === 'ZETLETTER') { fs = s.v; font = s.font; } else if (s.c === 'SCHRIJF') teksten.push([x, y, h, s.tekst, pk, fs, font]);
    else if (s.c === 'BEGINVORM') vorm = [[x, y]];
    else if (s.c === 'EINDVORM' && vorm) { vlakken.push([vorm, vk, lijnen.length]); const a = vorm[vorm.length - 1], b = vorm[0];
      if (pen && vorm.length > 2 && Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01) lijnen.push([a[0], a[1], b[0], b[1], pk, pd]); vorm = null; }
  } } catch (e) {}
  const m = 26, w = Math.max(160, x1 - x0 + 2 * m), hh = Math.max(140, y1 - y0 + 2 * m), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  let out = '', li = 0;
  const lijn = ([a, b, c, d, k, t]) => `<line x1="${f2(a)}" y1="${f2(-b)}" x2="${f2(c)}" y2="${f2(-d)}" stroke="${k}" stroke-width="${t}" stroke-linecap="round"/>`;
  for (const [pts, k, n] of vlakken) { while (li < n - (pts.length - 1)) out += lijn(lijnen[li++]); out += `<polygon points="${pts.map(q => f2(q[0]) + ',' + f2(-q[1])).join(' ')}" fill="${k}"/>`; }
  while (li < lijnen.length) out += lijn(lijnen[li++]);
  for (const [a, b, r, t, k, f, fn] of teksten) out += `<text x="${f2(a)}" y="${f2(-b)}" transform="rotate(${r} ${f2(a)} ${f2(-b)})" font-size="${f}" font-family="${fn.replace(/"/g, "'")}" fill="${k}">${logoEsc(t)}</text>`;
  const sc = Math.max(0.8, Math.max(w, hh) / 260);
  return `<svg viewBox="${f2(cx - w / 2)} ${f2(-cy - hh / 2)} ${f2(w)} ${f2(hh)}" style="background:${bg}">${out}${zicht ? `<g transform="translate(${f2(x)},${f2(-y)}) rotate(${h}) scale(${sc.toFixed(2)})">${logoSimon}</g>` : ''}</svg>`;
}
/* ---------- foutmeldingen: Simon vertelt zelf wat er mis is (alleen een hint, geen oplossing) ---------- */
const LENG = { FORWARD: 'VOORUIT', FD: 'VOORUIT', BACK: 'ACHTERUIT', BK: 'ACHTERUIT', BACKWARD: 'ACHTERUIT', RIGHT: 'RECHTS', RT: 'RECHTS', LEFT: 'LINKS', LT: 'LINKS',
  REPEAT: 'HERHAAL', PENUP: 'PENOP', PU: 'PENOP', PENDOWN: 'PENNEER', TO: 'LEER', END: 'EIND', SETPENCOLOR: 'PENKLEUR', SETPC: 'PENKLEUR', PENCOLOR: 'PENKLEUR', COLOR: 'PENKLEUR',
  SETPENSIZE: 'PENDIKTE', PENSIZE: 'PENDIKTE', SETWIDTH: 'PENDIKTE', HIDETURTLE: 'TURTLEUIT', HT: 'TURTLEUIT', SHOWTURTLE: 'TURTLEAAN', CLEARSCREEN: 'WISTEKENING', CS: 'WISTEKENING',
  CLEAN: 'WISTEKENING', CLEAR: 'WISTEKENING', HOME: 'NAARBEGIN', IF: 'ALS', ELSE: 'ANDERS', ENDIF: 'EINDALS', WHILE: 'ZOLANG', PRINT: 'SCHRIJF', LABEL: 'SCHRIJF', WRITE: 'SCHRIJF',
  SETXY: 'LOOPNAAR', SETPOS: 'LOOPNAAR', GOTO: 'LOOPNAAR', SETX: 'ZETX', SETY: 'ZETY', SETHEADING: 'RICHTING', SETH: 'RICHTING', WAIT: 'WACHT', BEGINFILL: 'BEGINVORM', ENDFILL: 'EINDVORM',
  SETFILLCOLOR: 'VULKLEUR', FILLCOLOR: 'VULKLEUR', SETBACKGROUND: 'ACHTERGROND', SETBG: 'ACHTERGROND', BACKGROUND: 'ACHTERGROND', ASK: 'VRAAG', MESSAGE: 'BERICHT', DO: 'DOE', LOOP: 'HERHAAL' };
const LVRAAG = { VOORUIT: 'Hoe ver moet ik vooruit?', ACHTERUIT: 'Hoe ver moet ik achteruit?', RECHTS: 'Hoeveel graden moet ik naar rechts draaien?', LINKS: 'Hoeveel graden moet ik naar links draaien?',
  HERHAAL: 'Hoe vaak moet ik het herhalen?', PENDIKTE: 'Hoe dik moet mijn pen worden?', WACHT: 'Hoe lang moet ik wachten?', RICHTING: 'Welke kant moet ik op kijken?',
  ZETX: 'Naar welke x moet ik?', ZETY: 'Naar welke y moet ik?', LOOPNAAR: 'Naar welk punt moet ik lopen?', RICHTINGNAAR: 'Naar welk punt moet ik kijken?', ZETTURTLE: 'Waar moet ik gaan staan?', CIRKEL: 'Hoe groot moet de cirkel worden?', BOOG: 'Hoeveel graden moet de boog zijn, en hoe groot?',
  PENKLEUR: 'Welke kleur moet mijn pen krijgen?', VULKLEUR: 'Met welke kleur moet ik inkleuren?', ACHTERGROND: 'Welke kleur moet de achtergrond krijgen?',
  ZOLANG: 'Hoe lang moet ik doorgaan?', ALS: 'Wat moet ik controleren?' };
const LVB = { VOORUIT: '100', ACHTERUIT: '100', RECHTS: '90', LINKS: '90', HERHAAL: '4', PENDIKTE: '3', WACHT: '500', RICHTING: '90', ZETX: '50', ZETY: '50', LOOPNAAR: '50, 100',
  RICHTINGNAAR: '50, 100', ZETTURTLE: '0, 0, 90', PENKLEUR: 'ROOD', VULKLEUR: 'GEEL', ACHTERGROND: 'BLAUW', ZOLANG: '$i < 10', ALS: '$a > 5', CIRKEL: '50', BOOG: '90, 50' };
const LGETAL = ['VOORUIT', 'ACHTERUIT', 'RECHTS', 'LINKS', 'PENDIKTE', 'HERHAAL', 'RICHTING', 'ZETX', 'ZETY', 'WACHT', 'CIRKEL'];
const LREKEN = [...LGETAL, 'BOOG', 'LOOPNAAR', 'RICHTINGNAAR', 'ZETTURTLE', 'ALS', 'ZOLANG', 'SCHRIJF'];
const LKLEURCMD = ['PENKLEUR', 'VULKLEUR', 'ACHTERGROND'];
function logoAfstand(a, b) { const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } }
  return d[b.length]; }
function logoLijkt(w, lijst) { const W = w.toUpperCase(); let best = null, bd = 9;
  for (const k of lijst) { const d = logoAfstand(W, k.toUpperCase()); if (d < bd) { bd = d; best = k; } }
  return best && bd <= (W.length <= 3 ? 1 : W.length <= 6 ? 2 : 3) && bd < W.length ? best : null; }
// losse woorden in een rekensom (niet tussen aanhalingstekens, niet na een $)
function logoWoorden(a) { const o = []; let q = false;
  for (let i = 0; i < a.length; i++) { const ch = a[i]; if (ch === '\\' && q) { i++; continue; } if (ch === '"') { q = !q; continue; } if (q) continue;
    if (/[A-Za-z_]/.test(ch) && !/[\w$.]/.test(a[i - 1] || '')) { const m = a.slice(i).match(/^[A-Za-z_]\w*/)[0]; o.push({ w: m, f: /^\s*\(/.test(a.slice(i + m.length)) }); i += m.length - 1; } }
  return o; }
function logoHaakjes(a) { let d = 0, q = false; for (const ch of a) { if (ch === '"') q = !q; if (q) continue; if (ch === '(') d++; if (ch === ')') d--; if (d < 0) return -1; } return d; }
const LMAG = new Set([...LFN.split('|'), ...Object.keys(LKLEUR).map(k => k.toLowerCase()), 'optekening', 'en', 'of', 'niet', 'true', 'false']);
function logoControle(code) {   // zoekt dingen die in LOGO fout gaan, en tekent het resultaat
  const P = logoOntleed(code), meld = [], zeg = (r, t, e = 'let') => { if (!meld.some(m => m.r === r && m.t === t)) meld.push({ r, t, e }); };
  const b = s => `<b>${logoEsc(s)}</b>`, namen = Object.values(P.procs).map(p => p.nm);
  let blokFout = false;
  // 1. blokken die niet goed sluiten: HERHAAL/ZOLANG-DOE, ALS-EINDALS, LEER-EIND, BEGINVORM-EINDVORM
  const SLUIT = { HERHAAL: 'DOE', ZOLANG: 'DOE', ALS: 'EINDALS', LEER: 'EIND', BEGINVORM: 'EINDVORM' }, stapel = [], kruis = {};
  const mist = o => { const r = o.k + 1; if (o.gemeld) return;
    if (o.c === 'HERHAAL' || o.c === 'ZOLANG') { zeg(r, `Deze ${b(o.c)} heeft geen ${b('DOE')}. Waar moet ik stoppen met herhalen?`, 'fout'); blokFout = true; }
    else if (o.c === 'ALS') { zeg(r, `Deze ${b('ALS')} heeft geen ${b('EINDALS')}. Waar houdt de ALS op?`, 'fout'); blokFout = true; }
    else if (o.c === 'LEER') { zeg(r, `Deze ${b('LEER')} heeft geen ${b('EIND')}. Waar houdt de opdracht ${b((P.R[o.k].a.split(/\s+/)[0]) || '')} op?`, 'fout'); blokFout = true; }
    else zeg(r, `Je begint hier een vorm, maar ik zie geen ${b('EINDVORM')}. Dan weet ik niet wanneer ik moet inkleuren.`); };
  P.R.forEach((r, k) => { if (!r.c) return; const c = LKW.includes(r.c) ? r.c : LENG[r.c.toUpperCase()] || r.c;
    if (c === 'LEER') { const oud = stapel.findIndex(o => o.c === 'LEER');
      if (oud >= 0) { zeg(k + 1, `Je maakt hier een nieuwe ${b('LEER')}, maar de vorige (regel ${stapel[oud].k + 1}) is nog niet klaar. Zet daar eerst ${b('EIND')} neer.`, 'fout'); blokFout = true; stapel[oud].gemeld = true; } }
    if (SLUIT[c]) { stapel.push({ c, k }); return; }
    if (c === 'ANDERS' && !stapel.some(o => o.c === 'ALS')) { zeg(k + 1, `Hier staat ${b('ANDERS')}, maar ik zie geen ${b('ALS')} die erbij hoort.`, 'fout'); blokFout = true; return; }
    if (!['DOE', 'EINDALS', 'EIND', 'EINDVORM'].includes(c)) return;
    let j = stapel.length - 1; while (j >= 0 && SLUIT[stapel[j].c] !== c) j--;
    if (j < 0 && kruis[c]) { kruis[c]--; return; }   // hoort bij een blok dat al als 'door elkaar' gemeld is
    if (j < 0) { const bij = { DOE: 'HERHAAL</b> of <b>ZOLANG', EINDALS: 'ALS', EIND: 'LEER', EINDVORM: 'BEGINVORM' }[c];
      zeg(k + 1, `Hier staat een ${b(c)}, maar ik zie geen <b>${bij}</b> die erbij hoort.`, c === 'EINDVORM' ? 'let' : 'fout'); if (c !== 'EINDVORM') blokFout = true; return; }
    while (stapel.length - 1 > j) { const o = stapel.pop(), sl = SLUIT[o.c];
      // sluit dit blok later nog? Dan lopen de blokken door elkaar
      let later = false; for (let q = k + 1, d = 0; q < P.R.length; q++) { const cq = P.R[q].c; if (cq === o.c) d++; else if (cq === sl) { if (d) d--; else { later = true; break; } } }
      if (later && !o.gemeld) { kruis[sl] = (kruis[sl] || 0) + 1; blokFout = true;
        zeg(k + 1, `Hier sluit je de ${b(stapel[j].c)} van regel ${stapel[j].k + 1} af met ${b(c)}, maar de ${b(o.c)} van regel ${o.k + 1} is dan nog open. De blokken lopen door elkaar: wat je als laatste begint, moet je als eerste afsluiten.`, 'fout'); }
      else mist(o); }
    stapel.pop(); });
  stapel.forEach(mist);
  // 2. elke regel apart bekijken
  P.R.forEach((r, k) => { if (!r.c) return; const n = k + 1, oorspr = (P.lijn[k].match(/^\S+/) || [''])[0];
    if (r.c !== 'LEER' && P.procs[oorspr.toLowerCase()] && (LAFK[oorspr.toUpperCase()] || LKW.includes(oorspr.toUpperCase()))) return;   // al gemeld bij de LEER
    const toew = P.lijn[k].match(/^\$(\w+)\s*=\s*(.*)$/);
    let reken = null;   // het stuk van de regel waarin gerekend wordt
    if (toew) { if (!toew[2].trim()) { zeg(n, `Welke waarde moet ${b('$' + toew[1])} krijgen? Bijvoorbeeld ${b('$' + toew[1] + ' = 100')}.`, 'fout'); return; } reken = toew[2]; }
    else if (/^\$/.test(oorspr)) { zeg(n, `Wil je ${b(oorspr)} een waarde geven? Schrijf dan bijvoorbeeld ${b(oorspr + ' = 100')}.`, 'fout'); return; }
    else if (!LKW.includes(r.c) && !P.procs[r.c.toLowerCase()]) {
      const W = oorspr.toUpperCase(), plak = W.match(/^([A-Z]+?)(-?[\d.(].*)$/), kort = plak && (LAFK[plak[1]] || (LKW.includes(plak[1]) ? plak[1] : null));
      if (kort) zeg(n, `Ik lees ${b(oorspr)} als één woord. Moet er een spatie tussen ${b(oorspr.slice(0, plak[1].length))} en ${b(oorspr.slice(plak[1].length))}?`, 'fout');
      else if (LENG[W]) zeg(n, `${b(oorspr)} is Engels. Ik spreek Nederlands: zeg maar ${b(LENG[W])}.`, 'fout');
      else { const l = logoLijkt(oorspr, [...LKW, ...namen]);
        zeg(n, l ? `Het woord ${b(oorspr)} ken ik niet. Bedoel je ${b(l)}?` : `Het woord ${b(oorspr)} ken ik niet. Wil je een eigen opdracht maken? Leer het me dan eerst met ${b('LEER')}.`, 'fout'); }
      return; }
    const p = P.procs[r.c.toLowerCase()];
    if (r.c === 'LEER') { const nm = (r.a.split(/\s+/)[0] || ''), NM = nm.toUpperCase();
      if (!nm) zeg(n, `Hoe heet je nieuwe opdracht? Na ${b('LEER')} hoort een naam, bijvoorbeeld ${b('LEER vierkant')}.`, 'fout');
      else if (LAFK[NM]) zeg(n, `De naam ${b(nm)} kan ik niet gebruiken: ${b(NM)} is al de afkorting van ${b(LAFK[NM])}. Kies een andere naam.`, 'fout');
      else if (LKW.includes(NM)) zeg(n, `De naam ${b(nm)} kan ik niet gebruiken: ${b(NM)} is al een LOGO-opdracht. Kies een andere naam.`, 'fout');
      return; }
    if (['DOE', 'EIND', 'EINDALS', 'ANDERS', 'BEGINVORM', 'EINDVORM', 'PENOP', 'PENNEER', 'TURTLEUIT', 'TURTLEAAN', 'WISTEKENING', 'NAARBEGIN', 'ASSENAAN', 'ASSENUIT', 'STOP'].includes(r.c) || (r.c === 'VUL' && !r.a.trim())) return;
    if (!r.a.trim() && LVRAAG[r.c]) { zeg(n, `${LVRAAG[r.c]} Na ${b(oorspr)} hoort ${LKLEURCMD.includes(r.c) ? 'een kleur' : r.c === 'ALS' || r.c === 'ZOLANG' ? 'een voorwaarde' : 'een getal'}, bijvoorbeeld ${b(oorspr + ' ' + LVB[r.c])}.`, 'fout'); return; }
    if (p) { const w = r.a.trim() ? logoSplits(r.a).length : 0, m = p.par.length, vb = `${p.nm} ${Array(m).fill('50').join(', ')}`;
      if (w < m) zeg(n, `${b(p.nm)} wil ${m} getal${m === 1 ? '' : 'len'}, maar ik krijg er ${w}. Bijvoorbeeld: ${b(vb)}`, 'fout');
      else if (w > m) zeg(n, `${b(p.nm)} wil ${m} getal${m === 1 ? '' : 'len'}, maar ik krijg er ${w}.${m ? ' Staat er een komma te veel?' : ''}`, 'fout');
      reken = r.a; }
    if (r.c === 'BOOG' && logoSplits(r.a).length !== 2) { zeg(n, `${b(oorspr)} wil twee getallen: hoeveel graden, en hoe groot (de straal). Bijvoorbeeld ${b(oorspr + ' 90, 50')}.`, 'fout'); return; }
    if (LGETAL.includes(r.c) && logoSplits(r.a).length > 1) { zeg(n, `Ik zie een komma in een getal. Ik reken met een punt: schrijf ${b(logoSplits(r.a).join('.'))}.`, 'fout'); return; }
    if (r.c === 'GEEFDOOR' && !P.R.some((q, j) => q.c === 'LEER' && j < k && P.procs[q.a.split(/\s+/)[0].toLowerCase()].e > k)) zeg(n, `${b('GEEFDOOR')} kan ik alleen gebruiken binnen een ${b('LEER')} &hellip; ${b('EIND')}.`, 'fout');
    if (LREKEN.includes(r.c)) reken = r.a;
    if (LKLEURCMD.includes(r.c) || r.c === 'PEN' || r.c === 'VUL') { const d = logoSplits(r.a), kl = r.c === 'PEN' ? (d.length >= 3 ? d.slice(0, 3) : d.slice(0, 1)) : d;
      if (d.some(v => /^-?[\d.]+(\s+-?[\d.]+)+$/.test(v.trim()))) { zeg(n, `Een kleur maak je met drie getallen: rood, groen en blauw. Zet een ${b('komma')} tussen de getallen, zoals ${b('255, 0, 0')}.`, 'fout'); return; }   // getallen zonder komma's
      if (kl.length === 1 && /^[A-Za-z]\w*$/.test(kl[0]) && !LKLEUR[kl[0].toUpperCase()] && !logoIsWillekeurig(kl[0])) { zeg(n, `De kleur ${b(kl[0])} ken ik niet. Kijk bij de knop ${b('Kleuren')}, of gebruik drie getallen, zoals ${b('128, 0, 128')}.`, 'fout'); return; }
      if (r.c !== 'PEN' && kl.length !== 1 && kl.length !== 3) { zeg(n, `Een kleur maak je met drie getallen: rood, groen en blauw. Hier staan er ${kl.length}.`, 'fout'); return; }
      if (kl.length === 3) kl.forEach(v => { const g = +v; if (/^-?\d+(\.\d+)?$/.test(v.trim()) && (g > 255 || g < 0)) zeg(n, `Kleurgetallen gaan van 0 tot 255. ${b(v.trim())} is te ${g > 255 ? 'groot' : 'klein'}.`); });
      reken = kl.length === 3 ? kl.join(', ') : null; if (r.c === 'PEN' && d.length !== 3) reken = [reken, d[d.length >= 3 ? 3 : 1]].filter(Boolean).join(', '); }
    if (reken == null) return;
    const h = logoHaakjes(reken);
    if (h > 0) { zeg(n, `Hier staat een haakje ${b('(')} dat niet wordt gesloten. Bij elk ${b('(')} hoort een ${b(')')}.`, 'fout'); return; }
    if (h < 0) { zeg(n, `Hier staat een haakje ${b(')')} te veel. Bij elk ${b(')')} hoort eerst een ${b('(')}.`, 'fout'); return; }
    for (const { w, f } of logoWoorden(reken)) { const W = w.toUpperCase();
      if (LMAG.has(w.toLowerCase())) continue;
      if (f) { zeg(n, `De rekenfunctie ${b(w)} ken ik niet. Ik ken ${LFN.split('|').join(', ')}.`, 'fout'); break; }
      if (LKW.includes(W) || LAFK[W]) { zeg(n, `Op deze regel staan twee opdrachten. Zet ${b(w)} op een nieuwe regel.`, 'fout'); break; }
      zeg(n, `Ik ken ${b(w)} niet. Bedoel je de variabele ${b('$' + w)}? Een variabele begint altijd met een ${b('$')}.`, 'fout'); break; }
  });
  // 3. het programma uitproberen
  let svg = '', stappen = 0, nu = 0;
  const binnen = r => Object.values(P.procs).find(p => p.s < r - 1 && p.e > r - 1);
  if (!blokFout && !meld.some(m => m.e === 'fout')) {
    logoMis = []; const t0 = Date.now();
    try { for (const s of logoLoop(P, 0, P.R.length, {})) { nu = s.i + 1;
        if (logoMis.length) { const pr = binnen(nu); logoMis.forEach(v => zeg(nu, v === 'aantal' ? (pr && s.env.__ouder ? `${b('$aantal')} telt de herhalingen, maar binnen ${b(pr.nm)} ken ik hem niet. Geef het getal mee als je ${b(pr.nm)} gebruikt.` : `${b('$aantal')} telt hoeveel keer Simon iets herhaalt. Hij werkt alleen tussen ${b('HERHAAL')} en ${b('DOE')}.`) : pr && s.env.__ouder ? `Binnen ${b(pr.nm)} ken ik ${b('$' + v)} niet. Geef het getal mee als je ${b(pr.nm)} gebruikt.` : `${b('$' + v)} heeft nog geen waarde. Geef hem eerst een waarde, bijvoorbeeld ${b('$' + v + ' = 100')}.`)); logoMis.length = 0; }
        if (s.c === 'VUL' && s.opLijn) zeg(nu, `Bij ${b('VUL')} staat Simon precies op een lijn. Dan weet hij niet welk vlak je bedoelt, dus hij kleurt niets. Zet Simon eerst midden in het vlak dat je wilt kleuren.`);
        if (s.v != null && typeof s.v === 'number' && !isFinite(s.v) || Array.isArray(s.v) && s.v.some(v => !isFinite(v)) || s.naar && s.naar.some(v => !isFinite(v)))
          throw new Error(/\/\s*[^/]/.test(P.R[s.i].a || '') ? 'nul' : 'reken');
        if (++stappen > 200000 || (!(stappen & 255) && Date.now() - t0 > 2500)) throw new Error('lang'); }
      logoMis = null; svg = logoTeken(code);
    } catch (er) { logoMis = null;
      if (er.message === 'lang' || er instanceof RangeError) {   // welke herhaling stopt er niet?
        let lus = null; P.R.forEach((q, k) => { if ((q.c === 'ZOLANG' || q.c === 'HERHAAL') && k < nu && logoDoe(P, k, P.R.length) >= nu - 1) lus = { c: q.c, k }; });
        if (er instanceof RangeError || !lus) zeg(nu, 'Ik blijf maar doorgaan en stop niet! Roept een opdracht zichzelf steeds weer aan?', 'fout');
        else if (lus.c === 'ZOLANG') zeg(lus.k + 1, `Ik blijf maar doorgaan en stop niet! Kijk naar deze ${b('ZOLANG')}: wordt die ooit onwaar?`, 'fout');
        else zeg(lus.k + 1, `Ik moet zo vaak herhalen dat ik nooit klaar ben. Is het getal bij deze ${b('HERHAAL')} niet te groot?`, 'fout'); }
      else if (er.message === 'nul') zeg(nu, 'Delen door 0 kan ik niet! Kijk naar de deling op deze regel.', 'fout');
      else zeg(nu, 'Op deze regel kan ik niet verder rekenen. Kijk naar de getallen en variabelen.', 'fout'); }
  }
  meld.sort((a, c) => (a.e === 'fout' ? 0 : 1) - (c.e === 'fout' ? 0 : 1) || a.r - c.r);
  return { meld, svg, ok: !meld.length, fout: meld.some(m => m.e === 'fout') };
}
