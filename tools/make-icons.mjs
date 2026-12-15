// Dibuja el icono de la app (tres opciones de respuesta, una marcada) en papel y tinta:
// fondo de papel, las opciones en gris tinta y la marcada en el azul de la app. Lo guarda como PNG sin dependencias.
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const BG = [250, 247, 242]; // #faf7f2, papel
const INK = [28, 27, 26]; // #1c1b1a
const BLUE = [47, 91, 234]; // #2f5bea
const OFF = 0.22; // las opciones sin marcar, tinta muy aguada

// Distancia con signo a un rectángulo redondeado (coordenadas en 0..1).
function rrect(x, y, cx, cy, hw, hh, r) {
  const dx = Math.abs(x - cx) - (hw - r);
  const dy = Math.abs(y - cy) - (hh - r);
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
}

const rows = [0.33, 0.5, 0.67];
// Devuelve [tinta, azul]: cuánto cubre este punto una opción sin marcar y cuánto la marcada.
function sample(x, y) {
  let off = 0;
  let on = 0;
  rows.forEach((cy, i) => {
    const hit = Math.hypot(x - 0.275, y - cy) < 0.048 || rrect(x, y, 0.56, cy, 0.19, 0.04, 0.04) < 0;
    if (hit && i === 1) on = 1;
    else if (hit) off = 1;
  });
  return [off, on];
}

function render(size) {
  const SS = 4;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let py = 0; py < size; py++) {
    raw[py * (size * 4 + 1)] = 0;
    for (let px = 0; px < size; px++) {
      let off = 0;
      let on = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
        const [f, n] = sample((px + (sx + 0.5) / SS) / size, (py + (sy + 0.5) / SS) / size);
        off += f;
        on += n;
      }
      off /= SS * SS;
      on /= SS * SS;
      const o = py * (size * 4 + 1) + 1 + px * 4;
      for (let c = 0; c < 3; c++) {
        const inked = BG[c] + (INK[c] - BG[c]) * OFF * off;
        raw[o + c] = Math.round(inked + (BLUE[c] - inked) * on);
      }
      raw[o + 3] = 255;
    }
  }
  return raw;
}

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, c]);
}
function png(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(render(size), { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

for (const s of [180, 192, 512]) writeFileSync(`icons/icon-${s}.png`, png(s));
console.log('iconos creados');
