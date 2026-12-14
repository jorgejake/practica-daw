// Convierte los XML de Daypo en preguntas de la app, una lista por asignatura.
// Junta las repetidas entre tests (mismo enunciado y mismas opciones): cada una guarda en qué tests sale.
// Uso: node tools/parse-daypo.mjs <carpeta con los xml> → content/daypo-<asignatura>.json y content/imagenes.json
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { TESTS } from './tests.mjs';

const dir = process.argv[2];
if (!dir) throw new Error('Falta la carpeta de los XML');

const ENT = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&apos;': "'", '&#39;': "'" };
const dec = (s) => s.replace(/&(lt|gt|amp|quot|apos|#39);/g, (m) => ENT[m]).replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const tidy = (s) => dec(s).replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9<>=]+/g, ' ').trim();
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);

mkdirSync('content', { recursive: true });
const images = [];
const report = {};

for (const [subject, tests] of Object.entries(TESTS)) {
  const byKey = new Map();
  const exams = [];
  let skipped = 0, total = 0;
  for (const test of tests) {
    const xml = readFileSync(join(dir, `${test.slug}.xml`), 'utf8');
    const ntest = +readFileSync(join(dir, `../page-${test.slug}.html`), 'utf8').match(/ntest = (\d+)/)[1];
    const blocks = xml.split('<c><t>').slice(1);
    const ids = [];
    blocks.forEach((b, i) => {
      total++;
      const type = b[0];
      const stem = (b.match(/<p>([\s\S]*?)<\/p>/) || [])[1];
      const code = (b.match(/<\/p>(?:<b[^>]*>[^<]*<\/b>)?<c>(\d+)<\/c>/) || [])[1];
      const opts = [...(b.match(/<r>([\s\S]*?)<\/r>/) || ['', ''])[1].matchAll(/<o>([\s\S]*?)<\/o>/g)].map((m) => tidy(m[1]));
      const hint = (b.match(/<h>([\s\S]*?)<\/h>/) || [])[1];
      const img = (b.match(/<b [^>]*>(\d+)<\/b>/) || [])[1];
      // Solo las de una respuesta (tipo 0). Las de relacionar y las de varias respuestas no encajan en el formato.
      if (type !== '0' || !stem || !code || code.length !== opts.length || (code.match(/2/g) || []).length !== 1 || opts.length < 2) { skipped++; return; }
      let s = tidy(stem).replace(/^uf\s*\d+\s*[-–:]\s*/i, '');
      const c = code.indexOf('2');
      // Opciones sin texto («...»): Daypo no sabe cuáles eran. Se quedan si la correcta sí lo tiene.
      if (!opts[c] || /^\.{2,}$/.test(opts[c])) { skipped++; return; }
      const key = norm(s) + '|' + opts.map(norm).sort().join('|') + (img ? `|img${ntest}_${img}` : '');
      let q = byKey.get(key);
      if (!q) {
        q = { id: `${subject.slice(0, 3)}-${hash(key)}`, k: 'd', s, o: opts, c, src: [], votes: {} };
        if (img) {
          q.img = `img/${ntest}_${img}.jpg`;
          images.push({ url: `https://www.daypo.com/testimages/${Math.floor(ntest / 1e4)}/${ntest}_${img}.jpg`, file: q.img });
        }
        byKey.set(key, q);
      }
      if (hint && !q.h) q.h = tidy(hint);
      q.src.push([test.slug, i + 1]);
      const right = norm(opts[c]);
      q.votes[right] = (q.votes[right] || 0) + 1;
      ids.push(q.id);
    });
    exams.push({ ...test, q: [...new Set(ids)] });
  }
  // Mismo enunciado y misma respuesta con otros distractores: es la misma pregunta. Se queda la versión
  // que sale en más tests y los exámenes de las demás pasan a usarla.
  const alias = new Map();
  const bySame = new Map();
  for (const q of byKey.values()) {
    const top = Object.entries(q.votes).sort((a, b) => b[1] - a[1])[0][0];
    const k = norm(q.s) + '|' + top + (q.img || '');
    const first = bySame.get(k);
    if (!first) { bySame.set(k, q); continue; }
    const [keep, drop] = first.src.length >= q.src.length ? [first, q] : [q, first];
    keep.src.push(...drop.src);
    for (const [o, n] of Object.entries(drop.votes)) keep.votes[o] = (keep.votes[o] || 0) + n;
    if (!keep.h && drop.h) keep.h = drop.h;
    alias.set(drop.id, keep.id);
    bySame.set(k, keep);
    byKey.forEach((v, kk) => { if (v === drop) byKey.delete(kk); });
  }
  const resolve = (id) => { while (alias.has(id)) id = alias.get(id); return id; };
  for (const e of exams) e.q = [...new Set(e.q.map(resolve))];
  // Si los tests no coinciden en la respuesta, gana la que más se repite; se apunta la duda.
  const questions = [...byKey.values()].map((q) => {
    const ranked = Object.entries(q.votes).sort((a, b) => b[1] - a[1]);
    if (ranked.length > 1) {
      q.c = q.o.findIndex((o) => norm(o) === ranked[0][0]);
      q.dis = ranked.map(([o, n]) => `${q.o.find((x) => norm(x) === o)} (${n})`);
    }
    delete q.votes;
    return q;
  });
  writeFileSync(`content/daypo-${subject}.json`, JSON.stringify({ questions, exams }, null, 1));
  report[subject] = { total, skipped, unique: questions.length, conflicts: questions.filter((q) => q.dis).length, images: questions.filter((q) => q.img).length, opts: questions.reduce((m, q) => ((m[q.o.length] = (m[q.o.length] || 0) + 1), m), {}) };
}
writeFileSync('content/imagenes.json', JSON.stringify(images, null, 1));
console.log(report);
