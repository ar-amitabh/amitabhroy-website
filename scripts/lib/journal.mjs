// Reads the published journal posts for the build scripts (prerendering and
// the sitemap), so both always work from the same list.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const JOURNAL_DIR = path.resolve('src/content/journal');

/**
 * Same small YAML subset as src/lib/frontmatter.ts: `key: value` lines, plus
 * indented lines that continue the value above them. Pages CMS wraps long
 * values that way, and the wrapped part used to be lost.
 */
export function parseFrontmatter(raw) {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (!normalized.startsWith('---\n')) return { data: {}, body: normalized };
  const end = normalized.indexOf('\n---', 4);
  if (end === -1) return { data: {}, body: normalized };

  const body = normalized.slice(end + 4).replace(/^\n/, '');
  const data = {};
  let lastKey = '';

  for (const rawLine of normalized.slice(4, end).split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    if (/^\s/.test(rawLine) && lastKey) {
      data[lastKey] = `${data[lastKey]} ${line}`.trim();
      continue;
    }

    const colon = line.indexOf(':');
    if (colon === -1) continue;
    lastKey = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    data[lastKey] = /^[>|][+-]?$/.test(value) ? '' : value;
  }

  for (const [key, value] of Object.entries(data)) {
    if (/^"[\s\S]*"$|^'[\s\S]*'$/.test(value) && value.length > 1) {
      data[key] = value.slice(1, -1);
    }
  }

  return { data, body };
}

/** Published posts, newest first. Drafts are left out. */
export async function loadJournalPosts() {
  const files = (await readdir(JOURNAL_DIR)).filter((f) => f.endsWith('.md'));
  const posts = [];

  for (const file of files) {
    const { data, body } = parseFrontmatter(await readFile(path.join(JOURNAL_DIR, file), 'utf8'));
    if (data.draft === 'true' || data.published === 'false') continue;
    const slug = data.slug || file.replace(/\.md$/i, '');
    const date = data.date || '2026-11-07';
    posts.push({
      slug,
      title: data.title || slug,
      seoTitle: data.seotitle || data.title || slug,
      subtitle: data.subtitle || '',
      description: data.description || data.subtitle || '',
      keywords: data.keywords || '',
      category: data.category || 'Architecture & Urban Planning',
      tags: (data.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      date,
      // Set `updated` in a post only when its content really changed.
      updated: data.updated && data.updated > date ? data.updated : '',
      order: Number(data.order) || 0,
      image: data.image || '/og-image.jpg',
      imageAlt: data.imagealt || data.title || '',
      wordCount: body.split(/\s+/).filter(Boolean).length,
      body: withoutRepeatedTitle(body, data.title || slug),
    });
  }

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime() || b.order - a.order,
  );
}

/** Mirrors getRelatedPosts() in src/data/journal.ts. */
export function relatedPosts(posts, current, limit = 3) {
  const index = posts.indexOf(current);
  const neighbour = posts[(index + 1) % posts.length];
  const tags = new Set(current.tags.map((t) => t.toLowerCase()));
  const score = (post) =>
    (post.category === current.category ? 3 : 0) +
    post.tags.filter((t) => tags.has(t.toLowerCase())).length;
  const closest = posts
    .filter((post) => post !== current && post !== neighbour)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit - 1);
  return neighbour === current ? closest : [...closest, neighbour];
}

/** Mirrors withoutRepeatedTitle() in src/lib/markdown.ts. */
function withoutRepeatedTitle(markdown, title) {
  const normalize = (value) => value.replace(/\s+/g, ' ').trim().toLowerCase();
  const match = markdown.match(/^\s*#{1,2}\s+(.+?)\s*#*\s*(?:\n|$)/);
  return match && normalize(match[1]) === normalize(title)
    ? markdown.slice(match[0].length).trimStart()
    : markdown;
}
