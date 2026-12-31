export interface FrontmatterResult {
  data: Record<string, string>;
  body: string;
}

/**
 * Parses the small YAML subset used by journal posts: `key: value` pairs
 * between two `---` fences, plus indented lines that continue the value above
 * them (Pages CMS wraps long values that way). Quoted values are unquoted;
 * everything else is kept as a string so callers decide how to interpret it.
 * scripts/lib/journal.mjs parses the same way for the build scripts.
 */
export function parseFrontmatter(source: string): FrontmatterResult {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() };
  }

  const end = normalized.indexOf('\n---', 4);
  if (end === -1) {
    return { data: {}, body: normalized.trim() };
  }

  const header = normalized.slice(4, end);
  const body = normalized.slice(end + 4).replace(/^\n/, '');
  const data: Record<string, string> = {};
  let lastKey = '';

  for (const rawLine of header.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    if (/^\s/.test(rawLine) && lastKey) {
      data[lastKey] = `${data[lastKey]} ${line}`.trim();
      continue;
    }

    const separator = line.indexOf(':');
    if (separator === -1) continue;

    lastKey = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    data[lastKey] = /^[>|][+-]?$/.test(value) ? '' : value;
  }

  for (const [key, value] of Object.entries(data)) {
    if (value.length > 1 && /^"[\s\S]*"$|^'[\s\S]*'$/.test(value)) {
      data[key] = value.slice(1, -1);
    }
  }

  return { data, body };
}
