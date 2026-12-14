// Lee el índice de cada libro de Ilerna (texto sacado con pdftotext -layout) y lo convierte en temas y apartados
// con su página. Guarda también el texto de cada apartado, para clasificar preguntas y para citarlas.
// Uso: node tools/book.mjs <carpeta con m06-layout.txt…> → content/libro-<asignatura>.json
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
export const BOOKS = { cliente: 'm06', servidor: 'm07', despliegue: 'm08', diseno: 'm09' };

const clean = (s) => s.replace(/\s+/g, ' ').replace(/ ([.,;:])/g, '$1').trim();

for (const [subject, file] of Object.entries(BOOKS)) {
  const pages = readFileSync(join(dir, `${file}-layout.txt`), 'utf8').replace(/\r/g, '').replace(/[\u0000-\u0008\u000b\u000e-\u001f]/g, '').split('\f');
  const toc = pages.slice(2, 5).join('\n').split('\n');
  const start = toc.findIndex((l) => /ÍNDICE/.test(l));
  const entries = [];
  let pending = '';
  for (const raw of toc.slice(start + 1)) {
    const line = raw.trim();
    if (!line || (!entries.length && !pending && !/^\d+\.\s/.test(line))) continue;
    if (/^Bibliograf/.test(line)) break;
    const text = pending ? `${pending} ${line}` : line;
    const m = text.match(/^(.*?)\s*\.{2,}\s*(\d+)$/) || text.match(/^(.*?\S)\s+(\d+)$/);
    if (!m) { pending = text; continue; }
    pending = '';
    const head = m[1].match(/^(\d+)\.(?:(\d+)\.)?\s+(.*)$/);
    if (!head) continue;
    entries.push({ t: head[1], a: head[2] ? `${head[1]}.${head[2]}` : null, title: clean(head[3]).replace(/\.+$/, ''), page: +m[2] });
  }
  const topics = [];
  for (const e of entries) {
    if (!e.a) topics.push({ id: e.t, title: e.title, page: e.page, apdos: [] });
    else topics.at(-1).apdos.push({ id: e.a, title: e.title, page: e.page });
  }
  // Texto de cada apartado: desde su página hasta la del siguiente (la intro del tema va con el primero).
  const flat = topics.flatMap((t) => t.apdos.map((a, i) => ({ ...a, from: i === 0 ? t.page : a.page })));
  const lastPage = entries.length ? pages.length - 3 : 0;
  flat.forEach((a, i) => {
    const to = i + 1 < flat.length ? flat[i + 1].from : lastPage;
    a.to = Math.max(a.from, to);
    a.text = pages.slice(a.from - 1, a.to).join('\n').replace(/[ \t]+/g, ' ');
  });
  writeFileSync(`content/libro-${subject}.json`, JSON.stringify({ topics, sections: flat }, null, 1));
  console.log(subject, topics.map((t) => `${t.id}:${t.apdos.length}`).join(' '), flat.length, 'apartados');
}
