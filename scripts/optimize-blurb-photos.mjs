// Blurb photos live at full size on another host. This writes lighter WebP copies
// into the site, without camera or location metadata, and records their sizes in
// src/data/blurb-photos.json. Run `npm run optimize:blurb-photos` after adding
// photos to a blurb. Only photos that are new since the last run are downloaded.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = path.join(root, 'src/data/blurb-photos.json');
const OUT = '/images/blurbs/photos';
// Photos sit inside a fixed frame, so the long edge is what matters.
const LONG_EDGES = [720, 1280];
// Optional folder of already downloaded originals, named by path with "/" as "__".
const cache = process.env.BLURB_PHOTO_CACHE;

const source = await readFile(path.join(root, 'src/data/blurb.ts'), 'utf8');
const blobBase = (await readFile(path.join(root, 'src/lib/blobStorage.ts'), 'utf8')).match(/BASE: '([^']+)'/)[1];
const photo = String.raw`[^'"\s)]+\.(?:jpe?g|png|webp|avif)`;
const found = new Set([
  ...[...source.matchAll(new RegExp(`https://${photo}`, 'gi'))].map((match) => match[0]),
  ...[...source.matchAll(new RegExp(`BLOB_PATTERNS\\.BASE \\+ ['"](${photo})`, 'gi'))].map((match) => blobBase + match[1]),
  ...[...source.matchAll(new RegExp(`['"](/images/blurbs/${photo})`, 'gi'))].map((match) => match[1]),
]);

const load = async (src) => {
  if (src.startsWith('/')) return readFile(path.join(root, 'public', src));
  const { pathname } = new URL(src);
  if (cache) {
    const local = await readFile(path.join(cache, pathname.slice(1).replaceAll('/', '__'))).catch(() => undefined);
    if (local) return local;
  }
  const response = await fetch(src, { signal: AbortSignal.timeout(120_000) });
  if (!response.ok) throw new Error(`${src} answered ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
};

const previous = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'));
const entries = {};
const queue = [...found].sort();
const convert = async (src) => {
  if (previous[src]) { entries[src] = previous[src]; return; }
  const original = await load(src);
  const { width, height, format } = await sharp(await sharp(original).rotate().toBuffer()).metadata();
  // Photos already in the site only need their size recorded.
  if (src.startsWith('/')) { entries[src] = { width, height }; return; }
  const parts = new URL(src).pathname.split('/').filter((part) => part && part !== 'blurbs');
  const base = [OUT, ...parts].join('/').replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9/]+/g, '-');
  const widths = [...new Set(LONG_EDGES.map((edge) => Math.round(width * Math.min(1, edge / Math.max(width, height)))))];
  await mkdir(path.join(root, 'public', path.dirname(base)), { recursive: true });
  for (const target of widths) {
    // Screenshots and charts hold small text, so they are compressed less.
    await sharp(original).rotate().resize({ width: target }).webp({ quality: format === 'png' ? 86 : 72, effort: 5 })
      .toFile(path.join(root, 'public', `${base}-${target}.webp`));
  }
  entries[src] = { base, widths, width, height };
  console.log(`  wrote ${base} (${widths.join(', ')})`);
};
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) await convert(queue.shift()); }));

const bases = Object.values(entries).flatMap((entry) => entry.base ?? []);
if (new Set(bases).size !== bases.length) throw new Error('Two photos would share a file name.');
const sorted = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(MANIFEST, `${JSON.stringify(sorted, null, 1)}\n`);
console.log(`Blurb photos ready: ${Object.keys(sorted).length} recorded, ${bases.length} with lighter copies.`);
