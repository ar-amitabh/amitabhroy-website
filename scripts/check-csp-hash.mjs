// Fails the build if the inline script in dist/index.html (the theme
// bootstrap) no longer matches the SHA-256 hash allowed by the
// Content-Security-Policy in dist/.htaccess. Without this check a
// harmless-looking edit to that script would be blocked in browsers.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const htaccess = readFileSync(join(dist, '.htaccess'), 'utf8');
const allowed = new Set([...htaccess.matchAll(/'(sha256-[A-Za-z0-9+/=]+)'/g)].map((m) => m[1]));

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== 'assets') walk(full);
    } else if (name === 'index.html') pages.push(full);
  }
})(dist);

let bad = 0;
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/ld\+json/.test(m[1])) continue;
    const hash = 'sha256-' + createHash('sha256').update(m[2]).digest('base64');
    if (!allowed.has(hash)) {
      console.error(`CSP hash missing for inline script in ${file}: '${hash}'`);
      bad++;
    }
  }
}
if (bad) process.exit(1);
console.log(`CSP check: ${pages.length} pages, inline scripts all match the policy.`);
