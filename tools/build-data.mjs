// Junta las preguntas de Daypo (content/daypo-*.json), su tema (content/temas-*.json, corregido con
// content/ajustes-temas.json) y las de Claude (content/claude-*.json) en lo que carga la app: data/<asignatura>.json.
// Uso: node tools/build-data.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readdirSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const opt = (p, empty) => (existsSync(join(ROOT, p)) ? read(p) : empty);

const SUBJECTS = [
  { id: 'cliente', name: 'Desarrollo web en entorno cliente', short: 'Cliente', module: 'M06' },
  { id: 'servidor', name: 'Desarrollo web en entorno servidor', short: 'Servidor', module: 'M07' },
  { id: 'despliegue', name: 'Despliegue de aplicaciones web', short: 'Despliegue', module: 'M08' },
  { id: 'diseno', name: 'Diseño de interfaces web', short: 'Diseño', module: 'M09' },
];

// Opciones que se refieren a otras por su posición o al conjunto: no se barajan.
const FIXED = /anterior|ningun[ao]|ambas|\btodas\b|\btodos\b|\b[a-d]\)? y (la )?[a-d]\)?(?=[\s.,)]|$)|son correctas|es correcta|respuestas? [a-d]\b|las dos\b|verdadero|falso/i;
// Tests de DAM (fondo amarillo): lo que no trata el libro de DAW se aparta como «fuera del libro».
const DAM_TESTS = new Set(['ilerna-desarrollo-interfaces-2025', 'desarrollo-interfaces-dam-ilerna-creado-2025', 'desarrollo-interface-dam-2025']);
const DAM_ONLY = /\bprueba|\binforme|nuget|xaml|visual studio|\bjava\b|\.jar\b|swing|jframe|jbutton|listener|constructor|\bclase\b|\.sln\b|netbeans|eclipse|ghostdoc|regresi[oó]n|caja (negra|blanca)|\balfa\b|\bbeta\b|paquete|instalador|instalaci[oó]n|manual de|jasper|ireport|getter|setter|public void|public string|\bm[eé]todo\b|checkbox|ischecked|combobox|textbox|wpf|windows forms|componente|\bjavabean|\bbean\b|throwable|excepci[oó]n|distribuci[oó]n de aplicaciones|firma de componentes|ayuda|tooltip|metadatos|documentaci[oó]n|depuraci[oó]n|versiones|asociaci[oó]n(es)? de archivo|\bsender\b|\bxul\b|key(pressed|released|typed)|gu[ií]a (de usuario|r[aá]pida)|publicaci[oó]n/i;

// Notas que alguien dejó como pregunta en un Daypo («mirar pacs uf4», sí / no): no son preguntas.
const JUNK = /^mirar pacs/i;

function seededOrder(id, n) {
  let h = parseInt(createHash('sha1').update(id).digest('hex').slice(0, 8), 16);
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 16) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const clean = (s) => s.replace(/^(?:uf\s*\d+\s*[-–:.]|EX\.?)\s*/i, '').replace(/…\.$/, '…').trim();

const errors = [];
const fail = (m) => errors.push(m);
const fixes = opt('content/ajustes-temas.json', {});

/** Siglas y palabras técnicas de content/glosario.txt, con la expresión que las encuentra en un resumen. */
const GLOSARIO = readFileSync(join(ROOT, 'content/glosario.txt'), 'utf8').split(/\r?\n/).filter((l) => l.trim() && l[0] !== '#').map((l) => {
  const [names, long, text] = l.split('|').map((x) => x.trim());
  if (!names || !text) fail(`content/glosario.txt: línea incompleta «${l.slice(0, 40)}»`);
  const all = names.split(', ');
  const alt = all.sort((a, b) => b.length - a.length).map((n) => { const e = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return /^\p{Ll}/u.test(n) && n !== 'jQuery' ? `[${n[0]}${n[0].toUpperCase()}]${e.slice(1)}` : e; });
  return { n: names, long, text, re: new RegExp(`(?<![\\p{L}\\p{N}.])(?:${alt.join('|')})(?![\\p{L}\\p{N}#]|\\.\\p{L})`, 'u') };
});
const SIN_GLOSA = new Set(['NET', 'IVA', 'DNI']);

/** Resúmenes de content/resumen-*.md: «# 1» o «## 1.1», «> » explicación fácil, una línea de esencia, «- » claves y «! » avisos. */
function readSummaries(subj, book) {
  const file = `content/resumen-${subj.id}.md`;
  const all = new Map();
  let cur = null;
  for (const line of readFileSync(join(ROOT, file), 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const head = line.match(/^##? (\S+)$/);
    if (head) {
      if (all.has(head[1])) fail(`${file}: ${head[1]} repetido`);
      all.set(head[1], cur = { f: '', e: '', k: [], o: [] });
    } else if (!cur) fail(`${file}: texto antes del primer título`);
    else if (line.startsWith('> ')) cur.f = line.slice(2);
    else if (line.startsWith('- ')) cur.k.push(line.slice(2));
    else if (line.startsWith('! ')) cur.o.push(line.slice(2));
    else if (cur.e) fail(`${file}: dos párrafos de esencia cerca de «${line.slice(0, 40)}»`);
    else cur.e = line;
    if ((line.match(/`/g) || []).length % 2 || (line.replace(/`[^`]*`/g, '').match(/\*\*/g) || []).length % 2) fail(`${file}: marca sin cerrar en «${line.slice(0, 50)}»`);
  }
  const ids = new Set(book.topics.flatMap((t) => [t.id, ...t.apdos.map((a) => a.id)]));
  for (const id of ids) { const r = all.get(id); if (!r || !r.f || !r.e || r.k.length < 3) fail(`${file}: falta el resumen de ${id}`); }
  for (const id of all.keys()) if (!ids.has(id)) fail(`${file}: ${id} no existe en el libro`);
  for (const [id, r] of all) {
    const text = [r.f, r.e, ...r.k, ...r.o].join(' \n ').replace(/`[^`]*`/g, ' ');
    r.g = GLOSARIO.map((g, i) => [i, text.search(g.re)]).filter(([, at]) => at >= 0).sort((a, b) => a[1] - b[1]).map(([i]) => i);
    for (const [s] of text.matchAll(/(?<![\p{L}\p{N}])[A-Z][A-Z0-9]+(?![\p{L}\p{N}])/gu)) if (!GLOSARIO.some((g) => g.re.test(s)) && !SIN_GLOSA.has(s)) fail(`${file}: ${id} usa «${s}» y no está en content/glosario.txt`);
  }
  return all;
}

/** Si queda algún ` o * suelto después de quitar el código, las negritas y las cursivas. */
const badMarks = (x) => /[`*]/.test(x.replace(/`[^`]+`/g, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(?=\S)([^*]*[^\s*])\*/g, '$1'));

const optKey = (o) => o.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/["'«»“”‘’]/g, '')
  .replace(/\s+/g, ' ').replace(/[.,:;]+(?= |$)/g, '').trim();
const ALL_OK = /^(todas|todos|ambas|ambos)( |$)(?!.*(fals|incorrect))/;
const NONE_OK = /^(ningun|(todas|todos|ambas|ambos) .*(fals|incorrect)|las anteriores respuestas no)/;

/** Qué es cada opción equivocada y por qué no vale (content/error-*.txt). Deja en q.m un texto por opción, null en la buena. */
function addErrors(subj, questions) {
  const file = `content/error-${subj.id}.txt`;
  const own = new Map();
  const copy = new Map();
  const dict = new Map();
  for (const line of readFileSync(join(ROOT, file), 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line[0] === '#') continue;
    if (badMarks(line.replace(/^= .+? \| /, ''))) fail(`${file}: marca sin cerrar en «${line.slice(0, 50)}»`);
    const d = line.match(/^= (.+?) \| (.+)$/);
    const c = line.match(/^(\S+) << (\S+)$/);
    const o = line.match(/^(\S+)((?: ~\d .+?)+)$/);
    if (d) {
      if (dict.has(optKey(d[1]))) fail(`${file}: «${d[1]}» repetida en el diccionario`);
      dict.set(optKey(d[1]), d[2].trim());
    } else if (c) copy.set(c[1], c[2]);
    else if (o) {
      if (own.has(o[1])) fail(`${file}: ${o[1]} repetido`);
      own.set(o[1], new Map(o[2].split(/ ~(?=\d )/).slice(1).map((x) => [+x[0], x.slice(2).trim()])));
    } else fail(`${file}: línea mal escrita «${line.slice(0, 50)}»`);
  }
  const byId = new Map(questions.map((q) => [q.id, q]));
  for (const id of [...own.keys(), ...copy.keys(), ...copy.values()]) if (!byId.has(id)) fail(`${file}: ${id} no existe`);
  const find = (id, key, seen = new Set()) => {
    const q = byId.get(id);
    if (!q || seen.has(id)) return null;
    const i = q.o.findIndex((o) => optKey(o) === key);
    return own.get(id)?.get(i) ?? (copy.has(id) ? find(copy.get(id), key, seen.add(id)) : null);
  };
  for (const q of questions) {
    for (const i of own.get(q.id)?.keys() ?? []) if (i === q.c || i >= q.o.length) fail(`${file}: ${q.id} ~${i} no es una opción equivocada`);
    q.m = q.o.map((o, i) => {
      if (i === q.c) return null;
      const key = optKey(o);
      const text = own.get(q.id)?.get(i) ?? find(q.id, key) ?? dict.get(key)
        ?? (NONE_OK.test(key) ? 'Sí hay una correcta entre las demás. Marca «ninguna» solo cuando hayas descartado las otras una a una.' : null)
        ?? (ALL_OK.test(key) ? 'Para marcar «todas» tienen que ser ciertas todas, y aquí hay alguna que es falsa.' : null);
      if (!text) fail(`${file}: falta ${q.id} ~${i} «${o.slice(0, 60)}»`);
      return text;
    });
  }
}

/** Porqués de content/porque-*.txt: «id[, id] | explicación !! aviso opcional». */
function readWhys(subj) {
  const file = `content/porque-${subj.id}.txt`;
  const all = new Map();
  for (const line of readFileSync(join(ROOT, file), 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line[0] === '#') continue;
    const at = line.indexOf(' | ');
    const [w, o, ...rest] = line.slice(at + 3).split(' !! ').map((x) => x.trim());
    if (at < 0 || !w || rest.length) fail(`${file}: línea mal escrita «${line.slice(0, 50)}»`);
    for (const x of [w, o || '']) if (badMarks(x)) fail(`${file}: marca sin cerrar en «${line.slice(0, 50)}»`);
    for (const id of line.slice(0, at).split(', ')) {
      if (all.has(id)) fail(`${file}: ${id} repetido`);
      all.set(id, { w, o });
    }
  }
  return all;
}

for (const subj of SUBJECTS) {
  const book = read(`content/libro-${subj.id}.json`);
  const daypo = read(`content/daypo-${subj.id}.json`);
  const temas = read(`content/temas-${subj.id}.json`);
  const apdo = new Map();
  for (const t of book.topics) for (const a of t.apdos) apdo.set(a.id, { ...a, topic: t.id });

  const questions = [];
  let outOfBook = 0;
  const junk = new Set(daypo.questions.filter((d) => JUNK.test(d.s.trim())).map((d) => d.id));
  for (const d of daypo.questions) {
    if (junk.has(d.id)) continue;
    const [guess, conf] = temas[d.id];
    let a = guess;
    const onlyDam = d.src.every(([slug]) => DAM_TESTS.has(slug));
    if (onlyDam && (conf < 0.1 || DAM_ONLY.test(`${d.s} ${d.o[d.c]}`))) a = null;
    if (d.id in fixes) a = fixes[d.id];
    if (a && !apdo.has(a)) fail(`${d.id}: apartado desconocido ${a}`);
    if (!a) outOfBook++;
    const q = { id: d.id, k: 'r', a, t: a ? apdo.get(a).topic : null, s: clean(d.s), o: d.o, c: d.c, src: d.src };
    if (d.h) q.n = d.h;
    if (d.img) q.img = d.img;
    if (d.dis) q.dis = d.dis;
    if (d.o.some((o) => FIXED.test(o)) || d.o.length === 2) q.fix = 1;
    questions.push(q);
  }

  // Preguntas de Claude, escritas a partir del libro: siempre con clave, cita y página.
  let nClaude = 0;
  const seen = new Set(questions.map((q) => q.id));
  const files = readdirSync(join(ROOT, 'content')).filter((f) => f.startsWith(`claude-${subj.id}`) && f.endsWith('.json')).sort();
  for (const c of files.flatMap((f) => read(`content/${f}`))) {
    const where = `claude-${subj.id} ${c.id}`;
    if (!c.id || seen.has(c.id)) fail(`${where}: id repetido o vacío`);
    seen.add(c.id);
    if (!apdo.has(c.apdo)) fail(`${where}: apartado desconocido ${c.apdo}`);
    if (!Array.isArray(c.options) || c.options.length !== 4) fail(`${where}: debe tener 4 opciones`);
    if (!(c.correct >= 0 && c.correct < 4)) fail(`${where}: respuesta fuera de rango`);
    if (new Set(c.options).size !== c.options.length) fail(`${where}: opciones repetidas`);
    if (!c.stem || !c.clave || !c.pagina) fail(`${where}: falta enunciado, clave o página`);
    // Se escriben con la buena en primer lugar: se barajan aquí, siempre igual para cada id, para que en los
    // simulacros (que respetan el orden guardado) la respuesta no caiga siempre en la a.
    const order = seededOrder(c.id, c.options.length);
    const q = { id: c.id, k: 'c', a: c.apdo, t: apdo.get(c.apdo)?.topic, s: c.stem, o: order.map((i) => c.options[i]), c: order.indexOf(c.correct), e: c.clave, p: c.pagina };
    if (c.cita) q.cita = c.cita;
    if (c.mas) q.x = c.mas;
    if (c.options.some((o) => FIXED.test(o))) q.fix = 1;
    questions.push(q);
    nClaude++;
  }

  for (const q of questions) if (!(q.c >= 0 && q.c < q.o.length)) fail(`${q.id}: respuesta fuera de rango`);

  // El porqué de cada respuesta, y las siglas que salen en la pregunta o en la explicación.
  const whys = readWhys(subj);
  for (const q of questions) {
    const y = whys.get(q.id);
    if (!y) { fail(`content/porque-${subj.id}.txt: falta ${q.id}`); continue; }
    whys.delete(q.id);
    q.w = y.w;
    if (y.o) q.wo = y.o;
    const text = [q.s, ...q.o, y.w, y.o || ''].join(' \n ');
    const g = GLOSARIO.map((x, i) => [i, text.search(x.re)]).filter(([, at]) => at >= 0).sort((a, b) => a[1] - b[1]).map(([i]) => i);
    if (g.length) q.g = g;
  }
  for (const id of whys.keys()) fail(`content/porque-${subj.id}.txt: ${id} no existe`);

  // Y qué es cada opción equivocada, con las siglas que solo salen ahí.
  addErrors(subj, questions);
  for (const q of questions) {
    const mg = q.m.map((t) => (t ? GLOSARIO.flatMap((x, i) => (x.re.test(t) && !q.g?.includes(i) ? [i] : [])) : []));
    if (mg.some((x) => x.length)) q.mg = mg;
  }

  const exams = daypo.exams.map((e) => {
    e = { ...e, q: e.q.filter((id) => !junk.has(id)) };
    const n = e.q.length;
    return {
      id: e.slug, title: e.title, when: e.when, sub: e.title.includes(e.when) ? `${n} preguntas` : `${e.when} · ${n} preguntas`, rec: e.rec || null,
      url: `https://www.daypo.com/${e.slug}.html`,
      penalty: 0, main: n, min: Math.max(15, Math.round(n * 1.2)), pts: +(10 / n).toFixed(4), q: e.q,
    };
  });
  const inBook = questions.filter((q) => q.t);
  const res = readSummaries(subj, book);
  const out = {
    id: subj.id, name: subj.name, short: subj.short, module: subj.module, unit: 'Tema', nOpts: 4,
    sim: { n: 30, min: 45, pts: 1 / 3, label: '30 preguntas de todos los temas, 45 minutos', sub: 'Mezcla de Daypo y de Claude' },
    topics: book.topics.map((t) => ({ id: t.id, title: t.title, page: t.page, res: res.get(t.id), apdos: t.apdos.map((a) => ({ ...a, res: res.get(a.id) })) })),
    gloss: GLOSARIO.map(({ n, long, text }) => [n, long, text]),
    questions,
    exams,
  };
  writeFileSync(join(ROOT, `data/${subj.id}.json`), JSON.stringify(out));
  console.log(`${subj.id}: ${questions.length - nClaude} de Daypo (${outOfBook} fuera del libro), ${nClaude} de Claude, ${inBook.length} en temas, ${questions.filter((q) => q.fix).length} con orden fijo, ${exams.length} tests`);
}

if (errors.length) {
  console.error('\nERRORES:\n' + errors.join('\n'));
  process.exit(1);
}

// Lista de archivos del modo sin conexión (con las imágenes de las preguntas) y su versión:
// cambia cuando cambia cualquier archivo de la app.
const swPath = join(ROOT, 'sw.js');
const assets = [
  'index.html', 'styles.css', 'manifest.webmanifest',
  ...readdirSync(join(ROOT, 'js')).filter((f) => f.endsWith('.js')).sort().map((f) => `js/${f}`),
  ...SUBJECTS.map((s) => `data/${s.id}.json`),
  ...readdirSync(join(ROOT, 'icons')).filter((f) => f.endsWith('.png')).sort().map((f) => `icons/${f}`),
  ...readdirSync(join(ROOT, 'img')).sort().map((f) => `img/${f}`),
];
let sw = readFileSync(swPath, 'utf8');
sw = sw.replace(/const ASSETS = \[[\s\S]*?\];/, `const ASSETS = [\n  './',\n${assets.map((a) => `  '${a}',`).join('\n')}\n];`);
const hash = createHash('sha1');
for (const a of assets) hash.update(readFileSync(join(ROOT, a)));
const version = hash.digest('hex').slice(0, 10);
writeFileSync(swPath, sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`));
console.log(`versión ${version} (${assets.length} archivos)`);
