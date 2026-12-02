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
  VG: 'VRAAG', VK: 'VULKLEUR', WA: 'WACHT', WT: 'WISTEKENING', ZL: 'ZETLETTER', ZT: 'ZETTURTLE', ZX: 'ZETX', ZY: 'ZETY', ZG: 'ZOLANG' };
const LKW = ['VOORUIT', 'ACHTERUIT', 'RECHTS', 'LINKS', 'PENKLEUR', 'PENDIKTE', 'VULKLEUR', 'BEGINVORM', 'EINDVORM', 'ACHTERGROND', 'PENOP', 'PENNEER', 'PEN', 'LEER', 'EIND', 'HERHAAL', 'DOE',
  'WISTEKENING', 'TURTLEUIT', 'TURTLEAAN', 'SCHRIJF', 'ZETLETTER', 'ZETTURTLE', 'ALS', 'ANDERS', 'EINDALS',
  'ZOLANG', 'RICHTING', 'RICHTINGNAAR', 'ZETX', 'ZETY', 'LOOPNAAR', 'NAARBEGIN', 'ASSENAAN', 'ASSENUIT', 'WACHT', 'STOP', 'VRAAG', 'BERICHT', 'GEEFDOOR'];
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
    js += x.slice(i, j).replace(/(?<![\w$])OPTEKENING\s*\(\s*([A-Za-z]+)\s*\)/gi, (m, k) => `F.op('${k.toUpperCase()}')`).replace(/(?<![\w$])OPTEKENING\b/gi, 'F.op()')
      .replace(new RegExp(`(?<![\\w$.'])(${LFN})\\b`, 'gi'), f => 'F.' + f.toLowerCase())
      .replace(new RegExp(`(?<![\\w$'])(${Object.keys(LKLEUR).join('|')})\\b(?!')`, 'gi'), k => `'${k.toUpperCase()}'`)
      .replace(/\$(\w+)/g, (m, n) => { const v = logoVar(n, env); return typeof v === 'string' ? JSON.stringify(v) : '(' + v + ')'; });
    i = j; }
  const F = { ...LF, op: k => logoOpTekening(env.__t, k) };
  return Function('F', '"use strict";return (' + js + ')')(F);
}
function logoVoorw(a, env) { return logoWaarde(a.replace(/<>/g, '!=').replace(/([^<>!=])=(?!=)/g, '$1==').replace(/\bEN\b/gi, '&&').replace(/\bOF\b/gi, '||').replace(/\bNIET\b/gi, '!'), env); }
function logoKleur(a, env) { if (LKLEUR[a.trim().toUpperCase()]) return LKLEUR[a.trim().toUpperCase()];
  const d = logoSplits(a).map(v => logoWaarde(v, env));
  if (d.length === 1 && typeof d[0] === 'string' && LKLEUR[d[0].toUpperCase()]) return LKLEUR[d[0].toUpperCase()];
  return d.length === 3 ? `rgb(${d.map(v => Math.max(0, Math.min(255, Math.round(+v || 0)))).join(',')})` : '#000000'; }
const logoRGB = k => { if (!k) return null; if (k[0] === '#') return [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)); const m = k.match(/\d+/g); return m ? m.slice(0, 3).map(Number) : null; };

/* ---------- Simon bijhouden tijdens het uitvoeren: plek, richting en wat er al getekend is ---------- */
const logoNieuweT = () => ({ x: 0, y: 0, h: 0, pen: true, pk: '#000000', pd: 1, vk: '#FFFFFF', vorm: null, lijnen: [], vlakken: [], stop: false, antwoord: undefined });
function logoTZet(t, s) {   // past de stap s toe op de bijgehouden Simon t
  if (s.c === 'VOORUIT' || s.c === 'ACHTERUIT') { let nx, ny;
    if (s.naar) [nx, ny] = s.naar; else { const d = s.c === 'VOORUIT' ? s.v : -s.v; nx = t.x + d * Math.sin(t.h * Math.PI / 180); ny = t.y + d * Math.cos(t.h * Math.PI / 180); }
    if (t.pen) t.lijnen.push([t.x, t.y, nx, ny, t.pk, t.pd]); t.x = nx; t.y = ny; if (t.vorm) t.vorm.push([nx, ny]); }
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
  const arg = !a ? '' : ' ' + a.split(/("(?:[^"\\]|\\.)*"|\$\w+|,)/).map(t => !t ? '' : t[0] === '"' ? `<span class="tx">${t}</span>` : t[0] === '$' ? `<span class="var">${t}</span>` : t === ',' ? ',' : LKLEUR[t.trim().toUpperCase()] ? `<span class="kl">${t}</span>` : `<span class="gt">${t}</span>`).join('');
  if (C === 'LEER' || C === 'LR') { const [nm, ...rest] = a.split(/\s+/); return `${sp}<b>${c}</b> <span class="proc">${nm}</span>${rest.length ? ' ' + rest.join(' ').split(/(\$\w+|,)/).map(t => t[0] === '$' ? `<span class="var">${t}</span>` : t).join('') : ''}`; }
  return kw ? `${sp}<b>${c}</b>${arg}` : `${sp}<span class="proc">${c}</span>${arg}`;
}
function logoUitleg(c, a, v) {
  const x = /[$*/()]/.test(a) ? ` <small>(${a} = ${getal(v)})</small>` : '';
  return { VOORUIT: `Simon loopt ${getal(v)} stappen vooruit.${x}`, ACHTERUIT: `Simon loopt ${getal(v)} stappen achteruit.${x}`, RECHTS: `Simon draait ${getal(v)} graden naar rechts.${x}`,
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
      for (let q = 1; q <= n && !t.stop; q++) { yield { env, i: k, info: `Herhaling ${q} van ${n}.` }; yield* logoLoop(P, k + 1, e, env); } k = e; continue; }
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
function logoControle(code) {   // zoekt dingen die in LOGO fout gaan, en tekent het resultaat
  const P = logoOntleed(code), meld = [], zeg = (r, t, e = 'let') => { if (!meld.some(m => m.r === r && m.t === t)) meld.push({ r, t, e }); };
  const tel = { ALS: 0, EINDALS: 0, HERHAAL: 0, ZOLANG: 0, DOE: 0, LEER: 0, EIND: 0, BEGINVORM: 0, EINDVORM: 0 };
  P.R.forEach((r, k) => { if (!r.c) return; const n = k + 1;
    if (tel[r.c] !== undefined) tel[r.c]++;
    if (/^\$\w+\s*=/.test(P.lijn[k])) return;
    if (!LKW.includes(r.c) && !P.procs[r.c.toLowerCase()]) zeg(n, `<b>${logoEsc(r.c)}</b> is geen LOGO-opdracht en ook geen eigen procedure (LEER). Typfout?`, 'fout');
    const p = P.procs[r.c.toLowerCase()];
    if (p && r.c !== 'LEER') { const w = logoSplits(r.a).length; if (w !== p.par.length) zeg(n, `<b>${p.nm}</b> heeft ${p.par.length} getal${p.par.length === 1 ? '' : 'len'} nodig, maar krijgt er ${w}. Vergeten komma?`, 'fout'); }
    if (['VOORUIT', 'ACHTERUIT', 'RECHTS', 'LINKS', 'PENDIKTE', 'HERHAAL', 'RICHTING', 'ZETX', 'ZETY', 'WACHT'].includes(r.c) && logoSplits(r.a).length > 1) zeg(n, 'Hier staat een komma in een getal. Gebruik een <b>punt</b>, zoals 0.5.', 'fout');
    if (r.c === 'GEEFDOOR' && !P.R.some((q, j) => q.c === 'LEER' && j < k && P.procs[q.a.split(/\s+/)[0].toLowerCase()].e > k)) zeg(n, '<b>GEEFDOOR</b> kan alleen binnen een <b>LEER</b> &hellip; <b>EIND</b>.', 'fout'); });
  if (tel.HERHAAL + tel.ZOLANG !== tel.DOE) zeg(0, `Er staan ${tel.HERHAAL + tel.ZOLANG} keer HERHAAL of ZOLANG en ${tel.DOE} keer DOE. Die moeten gelijk zijn.`, 'fout');
  if (tel.ALS !== tel.EINDALS) zeg(0, `Er staan ${tel.ALS} keer ALS en ${tel.EINDALS} keer EINDALS. Die moeten gelijk zijn.`, 'fout');
  if (tel.LEER !== tel.EIND) zeg(0, `Er staan ${tel.LEER} keer LEER en ${tel.EIND} keer EIND. Die moeten gelijk zijn.`, 'fout');
  if (tel.BEGINVORM !== tel.EINDVORM) zeg(0, `Er staan ${tel.BEGINVORM} keer BEGINVORM en ${tel.EINDVORM} keer EINDVORM.`);
  let svg = '', stappen = 0, nu = 0;
  if (!meld.some(m => m.e === 'fout' && !m.r)) {
    logoMis = []; const t0 = Date.now();
    try { for (const s of logoLoop(P, 0, P.R.length, {})) { nu = s.i + 1;
        if (logoMis.length) { logoMis.forEach(v => zeg(nu, `<b>$${v}</b> heeft hier nog geen waarde. Een procedure kan niet in het rugzakje van een andere kijken: geef het getal mee.`)); logoMis.length = 0; }
        if (++stappen > 200000 || (!(stappen & 255) && Date.now() - t0 > 2500)) throw new Error('lang'); }
      logoMis = null; svg = logoTeken(code);
    } catch (er) { logoMis = null; zeg(nu, er.message === 'lang' ? 'Het programma stopt niet (of is heel erg lang). Klopt een HERHAAL of ZOLANG wel?' : 'Hier kan de app niet verder rekenen. Kijk naar de getallen en variabelen op deze regel.', 'fout'); }
  }
  meld.sort((a, b) => a.r - b.r);
  return { meld, svg, ok: !meld.length, fout: meld.some(m => m.e === 'fout') };
}
