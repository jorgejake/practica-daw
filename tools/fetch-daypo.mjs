// Descarga los tests de Daypo de tools/tests.mjs: la página (para sacar su número, ntest) y el XML con
// las preguntas y las respuestas que sirve load.php. No vuelve a bajar los que ya están.
//   node tools/fetch-daypo.mjs <carpeta>      → <carpeta>/page-<slug>.html y <carpeta>/xml/<slug>.xml
// Después: node tools/parse-daypo.mjs <carpeta>/xml
import { mkdirSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { TESTS } from './tests.mjs';

const dir = process.argv[2];
if (!dir) { console.error('Uso: node tools/fetch-daypo.mjs <carpeta>'); process.exit(1); }
mkdirSync(join(dir, 'xml'), { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = { 'User-Agent': 'Mozilla/5.0' };

for (const [subj, tests] of Object.entries(TESTS)) {
  for (const { slug } of tests) {
    const xml = join(dir, 'xml', `${slug}.xml`);
    if (existsSync(xml) && statSync(xml).size > 0) continue;
    const url = `https://www.daypo.com/${slug}.html`;
    const page = await (await fetch(url, { headers: UA })).text();
    writeFileSync(join(dir, `page-${slug}.html`), page);
    const id = page.match(/ntest = (\d+)/)?.[1];
    if (!id) { console.log(`sin número: ${slug}`); continue; }
    await wait(1000);
    const res = await fetch('https://www.daypo.com/asps/load.php', {
      method: 'POST',
      headers: { ...UA, Referer: url, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `tes=${id}`,
    });
    const body = await res.text();
    writeFileSync(xml, body);
    console.log(subj, slug, id, body.length);
    await wait(1000);
  }
}
