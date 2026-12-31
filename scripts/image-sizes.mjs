// Runs before `vite build` and `vite`. For every journal and project cover it
//  1. writes smaller WebP copies to public/sized/ (not committed), so phones
//     and thumbnails do not download the full picture, and
//  2. records the real width and height in src/data/imageSizes.json, so pages
//     reserve the right space and state the right size to social networks.
// A new post's cover is picked up by itself. If a picture cannot be read, the
// page simply uses the original file.
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { loadJournalPosts } from './lib/journal.mjs';

const WIDTHS = [480, 768, 1200];
const OUT_DIR = path.resolve('public/sized');

const projects = await readFile(path.resolve('src/data/projects.ts'), 'utf8');
const covers = [...projects.matchAll(/^ {4}image: '([^']+)'/gm)].map((m) => m[1]);
// Pictures that only need their size recorded.
const sizeOnly = [
  ...covers.map((image) => image.replace(/\.webp$/, '.jpg')),
  '/amitabh-chondro-roy-architect-portrait.jpg',
  '/research-rangpur-hitech-park-conceptual-visual.jpg',
];
const resized = new Set([...(await loadJournalPosts()).map((post) => post.image), ...covers]);

await mkdir(OUT_DIR, { recursive: true });
const sizes = {};

for (const image of [...new Set([...resized, ...sizeOnly])].sort()) {
  if (!image.startsWith('/')) continue;
  const file = path.join(path.resolve('public'), decodeURIComponent(image));
  try {
    const { width, height } = await sharp(file).metadata();
    const entry = { width, height, sized: [] };
    if (resized.has(image) && image !== '/og-image.jpg') {
      const name = path.basename(image).replace(/\.\w+$/, '');
      const sourceTime = (await stat(file)).mtimeMs;
      for (const target of WIDTHS.filter((w) => w < width)) {
        const out = path.join(OUT_DIR, `${name}-${target}.webp`);
        const fresh = await stat(out).then((s) => s.mtimeMs >= sourceTime, () => false);
        if (!fresh) await sharp(file).resize({ width: target }).webp({ quality: 80 }).toFile(out);
        entry.sized.push(target);
      }
    }
    sizes[image] = entry;
  } catch (error) {
    if (resized.has(image)) console.warn(`Could not resize ${image}: ${error.message}`);
  }
}

const target = path.resolve('src/data/imageSizes.json');
const next = `${JSON.stringify(sizes, null, 2)}\n`;
if (next !== (await readFile(target, 'utf8').catch(() => ''))) await writeFile(target, next, 'utf8');
console.log(`Image sizes: ${Object.keys(sizes).length} pictures checked.`);
