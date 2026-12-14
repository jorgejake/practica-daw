// Enseña el texto del libro de una asignatura por apartados y con marcas de página, recortado,
// para escribir preguntas nuevas a partir de él.
// Uso: node tools/leer-libro.mjs <carpeta con m06.txt…> <asignatura> [desde-apartado] [hasta-apartado] [máx. caracteres por apartado]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, subject, from = '0', to = '99', max = '2600'] = process.argv.slice(2);
const FILE = { cliente: 'm06', servidor: 'm07', despliegue: 'm08', diseno: 'm09' }[subject];
const pages = readFileSync(join(dir, `${FILE}.txt`), 'utf8').replace(/\r/g, '').replace(/[\u0000-\u0008\u000b\u000e-\u001f]/g, '').split('\f');
const book = JSON.parse(readFileSync(`content/libro-${subject}.json`, 'utf8'));
const num = (id) => id.split('.').map(Number).reduce((a, b) => a * 100 + b);

for (const s of book.sections) {
  if (num(s.id) < num(from) || num(s.id) > num(to)) continue;
  let out = '';
  for (let p = s.from; p <= s.to && out.length < +max; p++) {
    const text = pages[p - 1].split('\n').filter((l) => l.trim().length > 2 && !/^\d+$/.test(l.trim())).join(' ').replace(/\s+/g, ' ');
    out += ` [p.${p}] ${text}`;
  }
  console.log(`\n## ${s.id} ${s.title} (pág. ${s.page})\n${out.slice(0, +max)}`);
}
