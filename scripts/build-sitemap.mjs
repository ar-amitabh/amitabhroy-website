// Writes dist/sitemap.xml: the main pages listed in public/sitemap.xml plus
// every published journal post. A new post enters the sitemap by itself as
// soon as it is in src/content/journal with `draft: false`.
import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadJournalPosts } from './lib/journal.mjs';

const SITE_URL = 'https://amitabhroy.bd';
const DIST_DIR = path.resolve('dist');

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const absolute = (url) => (url.startsWith('http') ? url : `${SITE_URL}${url}`);
const lastmod = (post) => post.updated || post.date;

const posts = await loadJournalPosts();

const entries = posts.map(
  (post) => `    <url>
        <loc>${escapeXml(`${SITE_URL}/blogs/${encodeURIComponent(post.slug)}/`)}</loc>
        <lastmod>${escapeXml(lastmod(post))}</lastmod>
        <image:image>
            <image:loc>${escapeXml(encodeURI(absolute(post.image)))}</image:loc>
            <image:title>${escapeXml(post.title)}</image:title>
        </image:image>
    </url>`,
);

let sitemap = await readFile(path.resolve('public/sitemap.xml'), 'utf8');

// The journal page changes whenever a post is added, so its date and picture
// follow the newest post.
if (posts.length > 0) {
  const newest = posts.map(lastmod).sort().at(-1);
  sitemap = sitemap
    .replace(/(<loc>https:\/\/amitabhroy\.bd\/blogs\/<\/loc>\s*<lastmod>)[^<]*/, `$1${newest}`)
    .replace(
      /(<loc>https:\/\/amitabhroy\.bd\/blogs\/<\/loc>[\s\S]*?<image:loc>)[^<]*/,
      `$1${escapeXml(encodeURI(absolute(posts[0].image)))}`,
    );
}

// Drop any article listed by hand, then add them all.
sitemap = sitemap
  .replace(/\s*<url>\s*<loc>https:\/\/amitabhroy\.bd\/blogs\/[^<]+<\/loc>[\s\S]*?<\/url>/g, '')
  .replace(/\s*<!--[\s\S]*?-->/g, '')
  .replace('</urlset>', () => `${entries.join('\n')}\n</urlset>`);

// Every address must be a page that exists in the build, listed once.
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const problems = locs.length === new Set(locs).size ? [] : ['an address is listed twice'];
for (const loc of locs) {
  const file = path.join(DIST_DIR, decodeURIComponent(new URL(loc).pathname), 'index.html');
  await access(file).catch(() => problems.push(`no page was built for ${loc}`));
}
if (problems.length > 0) {
  console.error(`Sitemap check failed: ${problems.join('; ')}`);
  process.exit(1);
}

await writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Sitemap: ${locs.length} addresses, ${posts.length} of them journal posts.`);
