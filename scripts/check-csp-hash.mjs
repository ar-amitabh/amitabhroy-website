// Fails the build if any prerendered page contains an inline executable
// script. The Content-Security-Policy in dist/.htaccess allows scripts from
// our own origin only, so an inline script would be blocked in browsers.
// JSON-LD blocks (type="application/ld+json") are data, not scripts.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const htaccess = readFileSync(join(dist, '.htaccess'), 'utf8');
if (/script-src[^;"]*'(unsafe-inline|sha256-)/.test(htaccess)) {
  console.error("CSP check: script-src must be 'self' only.");
  process.exit(1);
}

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
    console.error(`Inline script found in ${file}; move it to a file.`);
    bad++;
  }
  if (!/<script src="\/theme-init\.js"><\/script>/.test(html)) {
    console.error(`theme-init.js missing in ${file}`);
    bad++;
  }
}
if (bad) process.exit(1);
console.log(`CSP check: ${pages.length} pages, no inline scripts.`);
