// Asigna a cada pregunta de Daypo el apartado del libro que mejor la cubre (TF-IDF: enunciado y respuesta
// frente al texto de cada apartado). El resultado es una propuesta: content/ajustes-temas.json la corrige a mano.
// Uso: node tools/classify.mjs → content/temas-<asignatura>.json  (id → [apartado, confianza])
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const STOP = new Set(('de la que el en y a los se del las un por con no una su para es al lo como mas o pero sus le ha me si sin sobre este ya entre cuando todo esta ser son dos tambien fue habia era muy anos hasta desde esta mi porque que cual cuales sea esto estos estas otro otra otros otras puede pueden se debe hay tiene tienen cada mediante etc forma manera parte tipo tipos uso usar utiliza utilizar utilizamos podemos permite permiten siguiente siguientes correcta correctas incorrecta respuesta respuestas opcion opciones ninguna todas anteriores verdadero falso afirmacion indica cual dentro solo nos vez ejemplo debemos hacer hace www ilerna').split(' '));

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function tokens(s) {
  const out = [];
  for (const raw of norm(s).match(/[a-z_$][a-z0-9_$]*|\d+/g) || []) {
    if (raw.length < 3 && !/^\$/.test(raw)) continue;
    if (STOP.has(raw)) continue;
    // Raíz pobre para juntar singular y plural.
    out.push(raw.length > 5 ? raw.replace(/(es|s)$/, '') : raw);
  }
  return out;
}
const count = (toks, w = 1, into = new Map()) => { for (const t of toks) into.set(t, (into.get(t) || 0) + w); return into; };

for (const subject of ['cliente', 'servidor', 'despliegue', 'diseno']) {
  const book = JSON.parse(readFileSync(`content/libro-${subject}.json`, 'utf8'));
  const { questions } = JSON.parse(readFileSync(`content/daypo-${subject}.json`, 'utf8'));
  const docs = book.sections.map((sec) => {
    const tf = count(tokens(sec.text));
    count(tokens(sec.title), 6, tf); // el título del apartado pesa
    return { id: sec.id, tf };
  });
  const df = new Map();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
  const idf = (t) => Math.log((docs.length + 1) / ((df.get(t) || 0) + 0.5));
  for (const d of docs) {
    d.v = new Map();
    let n = 0;
    for (const [t, c] of d.tf) { const w = (1 + Math.log(c)) * idf(t); d.v.set(t, w); n += w * w; }
    d.n = Math.sqrt(n);
  }
  const out = {};
  for (const q of questions) {
    const tf = count(tokens(q.s), 1);
    count(tokens(q.o[q.c]), 1, tf);
    q.o.forEach((o, i) => { if (i !== q.c) count(tokens(o), 0.35, tf); });
    let qn = 0;
    const qv = new Map();
    for (const [t, c] of tf) { if (!df.has(t)) continue; const w = c * idf(t); qv.set(t, w); qn += w * w; }
    qn = Math.sqrt(qn) || 1;
    const scored = docs.map((d) => {
      let dot = 0;
      for (const [t, w] of qv) if (d.v.has(t)) dot += w * d.v.get(t);
      return [d.id, dot / (qn * d.n)];
    }).sort((a, b) => b[1] - a[1]);
    out[q.id] = [scored[0][0], +scored[0][1].toFixed(3), scored[1][0]];
  }
  writeFileSync(`content/temas-${subject}.json`, JSON.stringify(out, null, 0).replaceAll('],"', '],\n"'));
  const byTopic = {};
  for (const [a] of Object.values(out)) { const t = a.split('.')[0]; byTopic[t] = (byTopic[t] || 0) + 1; }
  const low = Object.values(out).filter((x) => x[1] < 0.08).length;
  console.log(subject, byTopic, 'baja confianza:', low);
}
if (!existsSync('content/ajustes-temas.json')) writeFileSync('content/ajustes-temas.json', '{}\n');
