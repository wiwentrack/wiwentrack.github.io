// Контуры букв WIWENTRACK из шрифта Playfair Display для объёмной надписи на первом экране.
// Запуск: node word.mjs  → src/word-glyphs.json
import fs from 'node:fs';
import wawoff2 from 'wawoff2';
import opentype from 'opentype.js';
const woff2 = fs.readFileSync(new URL('../../fonts/playfair-display-latin-wght-normal.woff2', import.meta.url));
const ttf = await wawoff2.decompress(woff2);
const font = opentype.parse(Buffer.from(ttf).buffer);
const WORD = 'WIWENTRACK', SIZE = 100;
const paths = font.getPaths(WORD, 0, 0, SIZE);
const glyphs = paths.map((p) => p.toPathData(2));
const advance = font.getAdvanceWidth(WORD, SIZE);
const capHeight = (font.tables.os2 && font.tables.os2.sCapHeight ? font.tables.os2.sCapHeight : 708) / font.unitsPerEm * SIZE;
fs.writeFileSync(new URL('./src/word-glyphs.json', import.meta.url), JSON.stringify({ word: WORD, size: SIZE, advance, capHeight, glyphs }));
console.log('glyphs', glyphs.length, 'advance', advance.toFixed(1), 'capHeight', capHeight.toFixed(1), 'bytes', JSON.stringify(glyphs).length);
