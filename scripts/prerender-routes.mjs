import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadJournalPosts, relatedPosts } from './lib/journal.mjs';

const SITE_URL = 'https://amitabhroy.bd';
const SITE_NAME = 'Amitabh Chondro Roy';
const DIST_DIR = path.resolve('dist');
const imageSizes = JSON.parse(await readFile(path.resolve('src/data/imageSizes.json'), 'utf8'));

/** The main picture of a page, with the srcset of coverProps() in src/lib/images.ts. */
function preloadCover(src, sizes) {
  const size = imageSizes[src];
  const name = path.basename(src).replace(/\.\w+$/, '');
  return {
    preload: src,
    preloadSizes: sizes,
    preloadSrcset: size?.sized.length
      ? [...size.sized.map((w) => `/sized/${name}-${w}.webp ${w}w`), `${src} ${size.width}w`].join(', ')
      : '',
  };
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Mirrors internalHref() in src/lib/markdown.ts. */
function internalHref(href) {
  const target = href.replace(/^https:\/\/(?:www\.)?amitabhroy\.bd(?=\/|$)/, '') || '/';
  if (!target.startsWith('/') || target.startsWith('//')) return href;
  const [, pathname, rest] = target.match(/^([^?#]*)(.*)$/);
  return /\/$|\.\w+$/.test(pathname) ? target : `${pathname}/${rest}`;
}

/** Escaped text with its links kept, so crawlers can follow them without scripts. */
function inlineHtml(source) {
  const plain = (value) =>
    escapeHtml(value.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1'));
  let html = '';
  let last = 0;
  for (const match of source.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g)) {
    html += plain(source.slice(last, match.index));
    const [whole, isImage, label, href] = match;
    if (isImage) {
      html += `<img src="${escapeHtml(href)}" alt="${escapeHtml(label)}" width="1200" height="800" loading="lazy" style="max-width:100%;height:auto" />`;
    } else if (/^(https?:|mailto:|\/)/i.test(href)) {
      html += `<a href="${escapeHtml(internalHref(href))}">${plain(label)}</a>`;
    } else {
      html += plain(label);
    }
    last = match.index + whole.length;
  }
  return html + plain(source.slice(last));
}

function markdownToSimpleHtml(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('|')) continue;
    if (line.startsWith('### ')) {
      out.push(`<h3>${escapeHtml(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      out.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      out.push(`<h1>${escapeHtml(line.slice(2))}</h1>`);
    } else if (line === '---') {
      out.push('<hr />');
    } else {
      out.push(`<p>${inlineHtml(line)}</p>`);
    }
  }
  return out.join('\n');
}

function extractFaqItems(markdown) {
  const normalized = markdown.replace(/\r\n?/g, '\n');
  const faqMatch = normalized.match(/^##\s+Frequently\s+Asked\s+Questions\s*$/im);
  if (!faqMatch || faqMatch.index === undefined) return [];

  const afterHeading = normalized.slice(faqMatch.index + faqMatch[0].length);
  const nextSectionMatch = afterHeading.match(/\n(?:##\s+[^\n]+|---\s*\n)/);
  const faqSection =
    nextSectionMatch && nextSectionMatch.index !== undefined
      ? afterHeading.slice(0, nextSectionMatch.index)
      : afterHeading;

  const items = [];
  const blocks = faqSection.split(/\n###\s+/).slice(1);
  if (blocks.length > 0) {
    for (const block of blocks) {
      const lines = block.trim().split('\n');
      const question = lines[0]?.replace(/^\d+\.\s*/, '').trim();
      const answer = lines
        .slice(1)
        .join(' ')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
      if (question && answer) {
        items.push({ question, answer });
      }
    }
    return items;
  }

  const rawLines = faqSection.split('\n').map((l) => l.trim()).filter(Boolean);
  for (let i = 0; i < rawLines.length - 1; i++) {
    if (rawLines[i].endsWith('?')) {
      const question = rawLines[i].replace(/\*\*([^*]+)\*\*/g, '$1').trim();
      const answer = rawLines[i + 1]
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .trim();
      if (question && answer && !answer.endsWith('?')) {
        items.push({ question, answer });
        i += 1;
      }
    }
  }
  return items;
}

const SECTION_LABELS = {
  about: 'About',
  work: 'Work & Case Studies',
  research: 'Research & Publications',
  blogs: 'Journal',
  contact: 'Contact',
};

function canonicalPath(routePath) {
  return routePath === '/' ? '/' : `${routePath.replace(/\/+$/, '')}/`;
}

function buildBreadcrumbSchema(routePath, routeTitle) {
  const segments = routePath.split('/').filter(Boolean);
  if (segments.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      ...segments.map((seg, idx) => {
        const isLast = idx === segments.length - 1;
        const itemPath = `/${segments.slice(0, idx + 1).join('/')}/`;
        const label = isLast
          ? routeTitle.replace(/\s*\|\s*Amitabh Chondro Roy.*$/i, '')
          : SECTION_LABELS[seg] || seg;
        return {
          '@type': 'ListItem',
          position: idx + 2,
          name: label,
          item: `${SITE_URL}${itemPath}`,
        };
      }),
    ],
  };
}

/** Same rule as withAuthor() in src/components/SEO.tsx. */
function withAuthor(title) {
  if (title.includes(SITE_NAME)) return title;
  const full = `${title} | ${SITE_NAME}`;
  if (full.length <= 60) return full;
  const short = `${title} | Amitabh Roy`;
  return short.length <= 65 ? short : title;
}

// Tags that react-helmet writes again once the page runs. Marking the static
// copies lets it replace them, so no page ends up with two of the same tag.
const HELMET_TAGS =
  /<meta (?:property="(?:og:site_name|og:locale|og:image:width|og:image:height)"|name="(?:author|robots|twitter:card)")[^>]*?(?=\s*\/?>)/g;

const SITE_NAV = `<nav aria-label="Main pages"><p>${[
  ['/', 'Home'],
  ['/about/', 'About and CV'],
  ['/work/', 'Work and case studies'],
  ['/research/', 'Research'],
  ['/blogs/', 'Journal'],
  ['/design/', 'Graphic design'],
  ['/contact/', 'Contact'],
]
  .map(([href, label]) => `<a href="${href}">${label}</a>`)
  .join(' · ')}</p></nav>`;

function buildRouteHtml(template, route) {
  const fullTitle =
    route.title === 'Home'
      ? 'Amitabh Chondro Roy | Architectural Designer & Urban Planning Researcher, Bangladesh'
      : withAuthor(route.title);
  // Every page's one address ends in a slash (https://amitabhroy.bd/about/),
  // matching the folder it is served from, sitemap.xml and .htaccess.
  const fullUrl = `${SITE_URL}${canonicalPath(route.path)}`;
  const imageUrl = route.image?.startsWith('http')
    ? route.image
    : `${SITE_URL}${route.image || '/og-image.jpg'}`;
  const ogType = route.type || 'website';

  let html = template;

  // Replace <title>
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title data-rh="true">${escapeHtml(fullTitle)}</title>`,
  );

  // Replace static OG and Twitter tags in template with route-specific data-rh="true" tags
  html = html
    .replace(
      /<meta property="og:type"[^>]*>/i,
      `<meta property="og:type" content="${escapeHtml(ogType)}" data-rh="true" />`,
    )
    .replace(
      /<meta property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${escapeHtml(fullTitle)}" data-rh="true" />`,
    )
    .replace(
      /<meta property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${escapeHtml(route.description)}" data-rh="true" />`,
    )
    .replace(
      /<meta property="og:image" content="[^"]*"[^>]*>/i,
      `<meta property="og:image" content="${escapeHtml(imageUrl)}" data-rh="true" />`,
    )
    .replace(
      /<meta property="og:image:alt"[^>]*>/i,
      `<meta property="og:image:alt" content="${escapeHtml(route.imageAlt || fullTitle)}" data-rh="true" />`,
    )
    .replace(
      /<meta name="twitter:title"[^>]*>/i,
      `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" data-rh="true" />`,
    )
    .replace(
      /<meta name="twitter:description"[^>]*>/i,
      `<meta name="twitter:description" content="${escapeHtml(route.description)}" data-rh="true" />`,
    )
    .replace(
      /<meta name="twitter:image"[^>]*>/i,
      `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" data-rh="true" />`,
    );

  if (route.image && route.image !== '/og-image.jpg') {
    // The template states the size of og-image.jpg, not of this picture.
    const size = imageSizes[route.image];
    html = html.replace(
      /(\s*<meta property="og:image:(width|height)" content=")[^"]*("[^>]*>)/g,
      (_tag, start, side, end) => (size ? `${start}${size[side]}${end}` : ''),
    );
  }
  html = html.replace(HELMET_TAGS, (tag) => `${tag} data-rh="true"`);

  if (route.path !== '/') {
    // The hero picture is only on the home page.
    html = html.replace(/\s*<link rel="preload" href="\/hero-courtyard[^>]*>/g, '');
  }

  const breadcrumbSchema = buildBreadcrumbSchema(route.path, route.title);
  const schemas = [];
  if (breadcrumbSchema) schemas.push(breadcrumbSchema);
  if (Array.isArray(route.jsonLd)) {
    schemas.push(...route.jsonLd);
  } else if (route.jsonLd) {
    schemas.push(route.jsonLd);
  }

  const extraHead = [
    `    <meta name="description" content="${escapeHtml(route.description)}" data-rh="true" />`,
    `    <link rel="canonical" href="${escapeHtml(fullUrl)}" data-rh="true" />`,
    `    <meta property="og:url" content="${escapeHtml(fullUrl)}" data-rh="true" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtml(route.imageAlt || fullTitle)}" data-rh="true" />`,
    route.preload
      ? `    <link rel="preload" as="image" href="${escapeHtml(route.preload)}"${route.preloadSrcset ? ` imagesrcset="${escapeHtml(route.preloadSrcset)}" imagesizes="${escapeHtml(route.preloadSizes)}"` : ''} fetchpriority="high" />`
      : '',
    route.keywords
      ? `    <meta name="keywords" content="${escapeHtml(route.keywords)}" data-rh="true" />`
      : '',
    ...schemas.map(
      (schema) => `    <script type="application/ld+json" data-rh="true">${JSON.stringify(schema)}</script>`,
    ),
  ]
    .filter(Boolean)
    .join('\n');

  html = html.replace('</head>', `${extraHead}\n  </head>`);

  if (route.noscriptHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"><main style="max-width:56rem;margin:0 auto;padding:5.5rem 1.5rem 3rem;font-family:Georgia,serif;color:#343638;background:#F6F4EF;line-height:1.7">${route.noscriptHtml}${SITE_NAV}</main></div>`,
    );
    html = html.replace(
      /<noscript>\s*<div[\s\S]*?<\/div>\s*<\/noscript>/i,
      `<noscript>\n      <div style="max-width:48rem;margin:4rem auto;padding:0 1.5rem;font-family:Georgia,serif;color:#343638;background:#F6F4EF;line-height:1.7">\n${route.noscriptHtml}\n${SITE_NAV}\n      </div>\n    </noscript>`,
    );
  }

  return html;
}

const baseTemplate = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

// 1. Load all journal posts
const journalPosts = await loadJournalPosts();

// Covers as the pages show them, by project address.
const projectCovers = Object.fromEntries(
  [
    ...(await readFile(path.resolve('src/data/projects.ts'), 'utf8')).matchAll(
      /^ {4}slug: '([^']+)'[\s\S]*?^ {4}image: '([^']+)'/gm,
    ),
  ].map((match) => [match[1], match[2]]),
);

// 2. Define portfolio case studies for pre-rendering
const caseStudies = [
  {
    slug: 'rangpur-hi-tech-park',
    title: 'Human-Centred Hi-Tech Park, Rangpur',
    year: '2021',
    location: 'Khalishakuri, Rangpur',
    categories: ['Architecture', 'Landscape', 'Research'],
    tags: ['Workplace Architecture', 'Biophilic Design', 'Thesis Research'],
    image: '/hi-tech-park-rangpur-aerial-masterplan.jpg',
    imageAlt:
      'Aerial rendering of the proposed Rangpur Hi-Tech Park: building blocks linked by walkways beside a pond, with courtyards, perimeter roads and dense planting',
    seoTitle: 'Rangpur Hi-Tech Park: Human-Centred Design Thesis',
    seoDescription: 'B.Arch thesis for a human-centred Hi-Tech Park in Rangpur, Bangladesh: masterplan, sections and biophilic, daylit workspaces. DOI published.',
    doi: '10.5281/zenodo.23915357',
    paragraphs: [
      'Located at Khalishakuri, Topodhan in Rangpur, the site holds mature jackfruit, mango, lemon and banana trees and meets pre-monsoon heat, monsoon rain and cool northern winter winds. A survey of 30 IT/ITES employees from 9 companies reported back or neck pain (86.7%), eye strain (80.0%) and stress (76.7%). Light, ventilation and greenery in existing offices rated lowest, 2.93 out of 5.',
      'Interconnected blocks frame a shaded central courtyard and stormwater pond, linked by semi-outdoor verandahs, a skybridge and planted terraces, with quiet focus zones beside collaborative studios. Eighteen design attributes cover the physical, social and psychological needs of employees.',
      'The thesis offers a reusable human-centred framework for workplace and Hi-Tech Park design in Bangladesh, paired with a post-occupancy evaluation protocol. Its limit: the survey is small and not representative, and ratings of the proposal measure expectation, not experience.',
    ],
    figures: [
      ['/hi-tech-park/rangpur-site-sun-path-wind-diagram-1536.webp', 'Site analysis: sun path and south-west summer wind at Khalishakuri, Rangpur'],
      ['/hi-tech-park/hi-tech-park-form-generation-1536.webp', 'Form generation: from three functions to one campus around water'],
      ['/research/figures/proposed-masterplan-1536.webp', 'Proposed masterplan: building blocks around the central landscape and retention pond'],
      ['/hi-tech-park/hi-tech-park-ground-floor-plan-1536.webp', 'Ground floor plan: courtyards at the centre and shallow plates for daylight'],
      ['/research/figures/longitudinal-section-v2-1536.webp', 'Longitudinal section: daylight and cross-ventilation through every floor'],
      ['/hi-tech-park/hi-tech-park-rentable-workspace-section-1536.webp', 'Rentable workspace section: gathering spaces, planted voids and offices'],
      ['/hi-tech-park/hi-tech-park-north-elevation-drawing-1536.webp', 'North elevation'],
      ['/hi-tech-park/hi-tech-park-south-elevation-drawing-1536.webp', 'South elevation'],
      ['/hi-tech-park/hi-tech-park-east-elevation-drawing-1536.webp', 'East elevation'],
      ['/hi-tech-park/hi-tech-park-west-elevation-drawing-1536.webp', 'West elevation'],
      ['/hi-tech-park/hi-tech-park-entry-plaza-1536.webp', 'Entry plaza'],
      ['/hi-tech-park/hi-tech-park-floating-deck-1536.webp', 'Floating deck beside the water'],
      ['/research/figures/courtyard-gathering-space-1536.webp', 'Courtyard as a common gathering space'],
      ['/hi-tech-park/hi-tech-park-daylight-ventilation-form-1536.webp', 'Form that promotes natural light and air ventilation'],
      ['/hi-tech-park-administrative-block-view-1536.webp', 'View from the administrative block'],
      ['/hi-tech-park-interconnected-spaces-1536.webp', 'Visually interconnected spaces'],
      ['/research/figures/natural-view-green-lens-1536.webp', 'Natural view as a green lens for eye relaxation'],
      ['/hi-tech-park/hi-tech-park-18-design-attributes-1536.webp', 'The 18 design attributes (physical, social and psychological) mapped to workspaces'],
    ],
    overview:
      'An 8.59-acre technology campus proposal in northern Bangladesh that replaces the conventional deep-plan glass office tower with four narrower, climate-responsive building blocks arranged around a shaded central courtyard (uthan) and rainwater retention pond.',
  },
  {
    slug: '500-bed-hospital-design',
    title: '500 Bed Medical College & Hospital',
    seoDescription: 'A 500-bed medical college and hospital proposal in Manikganj, organised around courtyards, with cross-ventilated wards and daylight-oriented rooms.',
    year: '2019',
    location: 'Manikganj, Bangladesh',
    categories: ['Architecture', 'Landscape'],
    tags: ['Healthcare', 'Healing Spaces', 'Passive Cooling'],
    image: '/hospital-500-bed-manikganj-aerial.jpg',
    imageAlt:
      'Aerial view of the 500-bed medical college and hospital proposal: brick and concrete blocks around a circular water court crossed by a bridge',
    overview:
      'A 500-bed medical college and hospital proposal in Manikganj, organised around courtyards instead of corridors, with cross-ventilated wards, daylight-oriented rooms and passive thermal design.',
    figures: [
      ['/work/500-bed-hospital-design/ground-floor-plan-1536.webp', 'Ground floor plan around the water courtyard'],
      ['/work/500-bed-hospital-design/second-floor-plan-1536.webp', 'Second floor plan: intensive care, delivery and wards'],
      ['/work/500-bed-hospital-design/section-1536.webp', 'Section A–A′'],
      ['/work/500-bed-hospital-design/physical-model-1536.webp', 'Physical study model'],
      ['/work/500-bed-hospital-design/waiting-corridor-1536.webp', 'Waiting corridor facing planting: design intent. Illustrative, AI-assisted visualisation.'],
      ['/work/500-bed-hospital-design/ward-1536.webp', 'Ward with a green outlook: design intent. Illustrative, AI-assisted visualisation.'],
    ],
  },
  {
    slug: 'sundar-bari-climate-housing',
    title: 'Sundar Bari: A Courtyard House for the Coast',
    seoDescription: 'A competition entry for a courtyard house on the Bay of Bengal coast, set out as three yards: planted front, shaded central court, permeable back.',
    year: '2020',
    location: 'Coastal Bangladesh',
    categories: ['Competitions', 'Architecture', 'Landscape'],
    tags: ['Competition', 'Courtyard House', 'Coastal Housing'],
    image: '/sundar-bari-climate-housing-competition.jpg',
    imageAlt:
      'View from a bamboo-framed space over the Sundar Bari homestead, with cattle shelter, pond and planting',
    overview:
      'A competition entry for a courtyard house on the coast of the Bay of Bengal, organised as three yards: a planted front, a shaded central courtyard and a permeable back.',
    figures: [
      ['/work/sundar-bari-climate-housing/aerial-1536.webp', 'The courtyard house and its yards from above'],
      ['/work/sundar-bari-climate-housing/courtyard-1536.webp', 'Courtyard: the home of daily activities, open to the sky'],
      ['/work/sundar-bari-climate-housing/garden-pond-1536.webp', 'Garden and pond beside the house'],
      ['/work/sundar-bari-climate-housing/competition-sheet-1536.webp', 'SEARCH competition presentation sheet (group entry, 2020)'],
    ],
  },
  {
    slug: 'renewal-of-public-realm-dinajpur',
    title: 'Renewal of Public Realm, Old Dinajpur',
    year: '2018',
    location: 'Dinajpur, Bangladesh',
    categories: ['Urban Planning', 'Landscape'],
    tags: ['Urban Design', 'Heritage Conservation', 'Public Realm'],
    image: '/dinajpur-public-realm-urban-design.jpg',
    imageAlt:
      'Dinajpur urban study board: land-use map, land-use charts and proposed interventions plan',
    overview:
      'A studio proposal for the historic core of Dinajpur: heritage-first zoning, pedestrian circulation and active streets, plazas and riverfront.',
    figures: [
      ['/work/renewal-of-public-realm-dinajpur/master-plan-13-moves-1536.webp', 'Proposed master plan with the 13 design moves numbered (2018 studio proposal)'],
      ['/work/renewal-of-public-realm-dinajpur/existing-land-use-2017-1536.webp', 'Existing land use, 2017 (from the RS map and field survey)'],
      ['/work/renewal-of-public-realm-dinajpur/detail-plans-1536.webp', 'Detail studies: community housing, Chawk Bazar, parking and the canal side'],
      ['/work/renewal-of-public-realm-dinajpur/physical-model-1536.webp', 'Physical model of the study area'],
      ['/work/renewal-of-public-realm-dinajpur/canal-walkway-1536.webp', 'Canal-side walkway and vendor space, conceptual view. Illustrative, AI-assisted visualisation.'],
      ['/work/renewal-of-public-realm-dinajpur/playground-1536.webp', 'Community playground on leftover ground, conceptual view. Illustrative, AI-assisted visualisation.'],
    ],
  },
  {
    slug: 'hstu-residential-complex',
    title: 'Residential Complex for HSTU Employee',
    year: '2018',
    location: 'Dinajpur, Bangladesh',
    categories: ['Architecture', 'Landscape'],
    tags: ['Housing', 'Courtyard Living', 'Co-operative'],
    image: '/hstu-residential-complex-aerial.jpg',
    imageAlt:
      'Aerial view of the HSTU residential complex: branching apartment clusters around a playing field, with planting, a pond and perimeter roads',
    overview:
      'A courtyard housing proposal for the employees of HSTU, Dinajpur: four home types of 1,200 to 2,200 sq ft, each arranged around a double-height courtyard.',
    figures: [
      ['/work/hstu-residential-complex/physical-model-1536.webp', 'Physical model of the complex'],
      ['/work/hstu-residential-complex/site-section-1536.webp', 'Section with micro-courtyards and terraces'],
      ['/work/hstu-residential-complex/floor-1700-1536.webp', 'Typical residential floor: units of about 1,700 sq ft'],
      ['/work/hstu-residential-complex/unit-1200-1536.webp', '1,200 sq ft home, illustrative view'],
      ['/work/hstu-residential-complex/unit-1400-1536.webp', '1,400 sq ft home, illustrative view'],
      ['/work/hstu-residential-complex/unit-1700-1536.webp', '1,700 sq ft home, illustrative view'],
      ['/work/hstu-residential-complex/unit-2200-1536.webp', '2,200 sq ft home, illustrative view'],
    ],
  },
  {
    slug: 'internship-construction-drawings',
    title: 'Internship: Construction Drawings, Sthapotik',
    year: '2019',
    location: 'Dhaka, Bangladesh',
    categories: ['Architecture'],
    tags: ['Construction Drawings', 'Detailing', 'Internship'],
    image: '/internship-construction-drawings.webp',
    imageAlt:
      'Ground floor and first floor construction drawings with grid lines and door and window tags',
    seoTitle: 'Construction Drawings: Sthapotik Internship',
    seoDescription: 'Working drawings from a 2019 internship at Sthapotik, Dhaka: floor plans with door and window tags and a full window detail.',
    overview:
      'Construction drawings for one institutional building, from a seven-week curricular internship at Sthapotik in Dhaka: working plans with every door and window tagged, and the details behind the tags.',
    figures: [
      ['/work/internship-construction-drawings/ground-floor-working-plan-1536.webp', 'Ground floor working plan with door and window tags'],
      ['/work/internship-construction-drawings/first-floor-working-plan-1536.webp', 'First floor working plan'],
      ['/work/internship-construction-drawings/window-ss-2-detail-1536.webp', 'Window SS-2: plan, elevation, section A-A and grille detail'],
    ],
  },
  {
    slug: 'skf-commercial-office-visualization',
    title: 'SK+F Commercial Workplace Visualization',
    seoDescription: 'Architectural visualization of the SK+F office in Dhaka, made during an internship: timber acoustic ceilings, balanced lighting and shared work zones.',
    year: '2019',
    location: 'Dhaka, Bangladesh',
    categories: ['Architecture'],
    tags: ['Workplace', 'Professional Practice', 'Spatial Visualization'],
    image: '/skf-office-commercial-3d-rendering.jpg',
    imageAlt:
      'Interior architectural visualization of the SK+F office showing warm timber baffles, daylight integration and collaborative work zones',
    overview:
      'Architectural visualization and material study completed during professional internship at Sthapotik in Dhaka, exploring warm acoustic timber ceilings, balanced task lighting and collaborative workplace zoning.',
  },
];

// 3. Define static routes to pre-render
const routes = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Home',
    description:
      'Amitabh Chondro Roy is an architectural designer and urban planning researcher in Bangladesh, focused on climate-responsive design and healthy cities.',
    image: '/og-image.jpg',
    type: 'profile',
    noscriptHtml: `<h1>Amitabh Chondro Roy</h1><p>Architecture, urban planning and sustainable design in Bangladesh.</p><p>Human-centred, climate-responsive and sustainable design, informed by architecture, urban planning and empirical workplace research.</p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      dateModified: '2026-12-31T00:00:00+06:00',
      mainEntity: {
        '@id': `${SITE_URL}/#person`,
      },
    },
  },
  {
    path: '/about',
    outFile: 'about/index.html',
    title: 'About Amitabh Chondro Roy | Architectural Designer & Urban Planning Researcher',
    description:
      'About Amitabh Chondro Roy, B.Arch (HSTU) architectural designer researching healthy cities, climate-responsive architecture, and urban planning in Bangladesh.',
    image: '/amitabh-chondro-roy-architect-portrait.jpg',
    preload: '/amitabh-chondro-roy-architect-portrait.jpg',
    noscriptHtml: `<h1>About Amitabh Chondro Roy (Amitabh Roy)</h1><p>Designing with evidence, climate, and human wellbeing in view. Architectural designer and urban-planning researcher based in Bangladesh.</p>`,
  },
  {
    path: '/work',
    ...preloadCover(projectCovers[caseStudies[0].slug] ?? caseStudies[0].image, '(min-width: 768px) 50vw, 100vw'),
    outFile: 'work/index.html',
    title: 'Architecture & Urban Design Case Studies',
    description:
      'Explore architectural, urban design, and climate-responsive case studies by Amitabh Chondro Roy across Rangpur, Dinajpur, Dhaka, and rural Bangladesh.',
    image: '/og-image.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/work/#collection`,
      name: 'Architecture & Urban Design Case Studies | Amitabh Chondro Roy',
      url: `${SITE_URL}/work/`,
      description:
        'Selected architectural, urban planning, and climate-responsive design case studies and architectural photography in Bangladesh.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: caseStudies.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}/work/${p.slug}/`,
          name: p.title,
        })),
      },
    },
    noscriptHtml: `<h1>Architecture &amp; Urban Design Case Studies — Amitabh Chondro Roy</h1><ul>${caseStudies
      .map(
        (p) =>
          `<li><a href="/work/${escapeHtml(p.slug)}/">${escapeHtml(p.title)}</a> — ${escapeHtml(p.overview)}</li>`,
      )
      .join('')}</ul>`,
  },
  {
    path: '/research',
    outFile: 'research/index.html',
    title: 'Workplace Wellbeing & Climate-Responsive Design Research',
    description:
      'Empirical workplace wellbeing and climate-responsive architecture research by Amitabh Chondro Roy, featuring the 30-respondent Rangpur Hi-Tech Park study.',
    image: '/research-rangpur-hitech-park-conceptual-visual.jpg',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        '@id': `${SITE_URL}/research/#thesis`,
        headline:
          'Designing a Human-Centred Work Environment for the Employee of Rangpur Hi-Tech Park',
        name: 'Designing a Human-Centred Work Environment for the Employee of Rangpur Hi-Tech Park',
        description:
          'Empirical B.Arch thesis study evaluating indoor environmental quality (IEQ), passive cooling, and human-centred workplace architecture for 30 IT/ITES professionals in Bangladesh.',
        datePublished: '2021-12-01',
        dateModified: '2026-11-06',
        inLanguage: 'en-US',
        url: `${SITE_URL}/research/`,
        sameAs: 'https://doi.org/10.5281/zenodo.23915357',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'DOI',
          value: '10.5281/zenodo.23915357',
        },
        image: `${SITE_URL}/research-rangpur-hitech-park-conceptual-visual.jpg`,
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
        publisher: {
          '@type': 'CollegeOrUniversity',
          name: 'Hajee Mohammad Danesh Science and Technology University (HSTU)',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        '@id': `${SITE_URL}/research/#dataset`,
        name: 'Rangpur Hi-Tech Park Employee Workplace Wellbeing & IEQ Survey Dataset (n = 30)',
        description:
          'Questionnaire answers from 30 IT/ITES employees of 9 companies in Bangladesh, who rated six workplace dimensions on a five-point scale for their current workplace (mean 3.12) and for a proposed human-centred workplace described to them (mean 4.07). The ratings are perceptions and expectations, not measured performance.',
        url: `${SITE_URL}/research/#field-evidence`,
        sameAs: 'https://doi.org/10.5281/zenodo.23915357',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        isAccessibleForFree: true,
        creator: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: SITE_NAME,
        },
      },
    ],
    noscriptHtml: `<h1>Workplace Wellbeing &amp; Climate-Responsive Design Research — Amitabh Chondro Roy</h1><p>Designing a Human-Centred Work Environment for the Employee of Rangpur Hi-Tech Park (Zenodo DOI: 10.5281/zenodo.23915357, ORCID: 0009-0004-6847-0225).</p><p>My survey asked 30 IT/ITES employees from 9 companies to rate their current workplace and a proposed one described to them. The mean rating was 3.12 out of 5 for the current workplace and 4.07 for the proposed one. Perceived productivity was rated 3.20 and 3.90. These are ratings of an imagined design by a small sample, not measured gains.</p>`,
  },
  {
    path: '/blogs',
    ...(journalPosts[0] ? preloadCover(journalPosts[0].image, '(min-width: 1024px) 50vw, 100vw') : {}),
    outFile: 'blogs/index.html',
    title: 'Architecture, Climate & Urban Design Journal',
    description:
      'Journal essays by Amitabh Chondro Roy on courtyard cooling, dighi waterbodies, passive office design, workplace wellbeing, and urban planning in Bangladesh.',
    image: '/og-image.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE_URL}/blogs/#blog`,
      name: 'Architecture, Climate & Urban Design Journal | Amitabh Chondro Roy',
      url: `${SITE_URL}/blogs/`,
      inLanguage: 'en-US',
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_NAME,
      },
      blogPost: journalPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `${SITE_URL}/blogs/${post.slug}/`,
        datePublished: post.date,
        description: post.description,
      })),
    },
    noscriptHtml: `<h1>Architecture, Climate &amp; Urban Design Journal — Ideas shaped by place</h1><ul>${journalPosts
      .map(
        (p) =>
          `<li><a href="/blogs/${escapeHtml(p.slug)}/">${escapeHtml(p.title)}</a> — ${escapeHtml(p.description)}</li>`,
      )
      .join('')}</ul>`,
  },
  {
    path: '/contact',
    outFile: 'contact/index.html',
    title: 'Contact for Architecture & Research Collaborations',
    description:
      'Contact Amitabh Chondro Roy for MSc/PhD urban planning research, sustainable architecture roles, and climate-responsive design commissions in Bangladesh.',
    image: '/og-image.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact/#contact`,
      name: 'Contact Amitabh Chondro Roy — Architecture & Research Collaborations',
      url: `${SITE_URL}/contact/`,
      mainEntity: {
        '@id': `${SITE_URL}/#person`,
      },
    },
    noscriptHtml: `<h1>Contact Amitabh Chondro Roy</h1><p>Email: <a href="mailto:arc.mit07@gmail.com">arc.mit07@gmail.com</a></p>`,
  },
  {
    path: '/design',
    outFile: 'design/index.html',
    title: 'Graphic & Brand Identity Design',
    description:
      'Logo and brand identity work by Amitabh Chondro Roy for international clients.',
    image: '/og-image.jpg',
    noscriptHtml: `<h1>Graphic design by Amitabh Chondro Roy</h1>`,
  },
  {
    path: '/privacy',
    outFile: 'privacy/index.html',
    title: 'Privacy Policy',
    description:
      'Privacy Policy for amitabhroy.bd — what the contact form collects, what the site does not track, and how to ask for your message to be deleted.',
    image: '/og-image.jpg',
    noscriptHtml: `<h1>Privacy Policy — Amitabh Chondro Roy</h1><p>This site runs no analytics, no advertising trackers and no cookies of its own. Messages sent through the contact form are used only to reply, and are never shared or used for marketing.</p>`,
  },
  {
    path: '/terms',
    outFile: 'terms/index.html',
    title: 'Terms of Use',
    description:
      'Terms of Use for amitabhroy.bd — who owns the work shown here, what you may share, and what needs permission.',
    image: '/og-image.jpg',
    noscriptHtml: `<h1>Terms of Use — Amitabh Chondro Roy</h1><p>All content on this site belongs to Amitabh Chondro Roy unless credited otherwise. You may share links and quote short excerpts with attribution for non-commercial purposes; commercial use needs written permission.</p>`,
  },
];

// 4. Add individual case study routes (/work/:slug)
for (const project of caseStudies) {
  const projectPath = `/work/${project.slug}`;
  routes.push({
    path: projectPath,
    outFile: `work/${project.slug}/index.html`,
    title: project.seoTitle ?? `${project.title} — Case Study`,
    description: project.seoDescription ?? project.overview,
    keywords: `${project.title}, ${project.tags.join(', ')}, ${project.location}, Amitabh Chondro Roy`,
    image: project.image,
    imageAlt: project.imageAlt,
    ...preloadCover(projectCovers[project.slug] ?? project.image, 'max(100vw, 456px)'),
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}${projectPath}/#project`,
      name: project.title,
      headline: project.title,
      description: project.overview,
      url: `${SITE_URL}${projectPath}/`,
      image: [
        `${SITE_URL}${project.image}`,
        ...(project.figures ?? []).map(([src, caption]) => ({
          '@type': 'ImageObject',
          contentUrl: `${SITE_URL}${src}`,
          caption,
          creditText: SITE_NAME,
          creator: {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: SITE_NAME,
          },
          copyrightNotice: `© ${SITE_NAME}`,
          // The Terms of Use page states who owns the work, what may be
          // reused and how to ask for permission (Google image metadata).
          license: `${SITE_URL}/terms/`,
          acquireLicensePage: `${SITE_URL}/terms/`,
        })),
      ],
      ...(project.doi ? { identifier: `https://doi.org/${project.doi}`, sameAs: `https://doi.org/${project.doi}` } : {}),
      dateCreated: project.year,
      spatialCoverage: {
        '@type': 'Place',
        name: project.location,
      },
      genre: project.categories,
      keywords: project.tags.join(', '),
      creator: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_NAME,
      },
    },
    noscriptHtml: `<article><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.location)} · ${escapeHtml(project.year)}</p><p>${escapeHtml(project.overview)}</p>${(project.paragraphs ?? []).map((text) => `<p>${escapeHtml(text)}</p>`).join('')}${(project.figures ?? []).length ? `<h2>Drawings and views</h2><ul>${project.figures.map(([src, caption]) => `<li><a href="${src}">${escapeHtml(caption)}</a></li>`).join('')}</ul>` : ''}${project.doi ? `<p><a href="https://doi.org/${project.doi}">Read the thesis (DOI ${project.doi})</a></p>` : ''}<p><a href="/work/">Back to all case studies</a></p></article>`,
  });
}

// 5. Add individual blog post routes (/blogs/:slug)
for (const post of journalPosts) {
  const postPath = `/blogs/${post.slug}`;
  const coverUrl = post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`;
  const faqItems = extractFaqItems(post.body);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: 'en-US',
    wordCount: post.wordCount,
    articleSection: post.category,
    image: coverUrl,
    mainEntityOfPage: `${SITE_URL}${postPath}/`,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: 'Amitabh Roy',
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
    },
  };
  const postSchemas =
    faqItems.length > 0
      ? [
          articleSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
        ]
      : articleSchema;
  routes.push({
    path: postPath,
    outFile: `blogs/${post.slug}/index.html`,
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    image: post.image,
    imageAlt: post.imageAlt,
    ...(post.image === '/og-image.jpg' ? {} : preloadCover(post.image, '(min-width: 768px) 704px, 100vw')),
    type: 'article',
    jsonLd: postSchemas,
    noscriptHtml: `<article><h1>${escapeHtml(post.title)}</h1>${post.subtitle ? `<p><em>${escapeHtml(post.subtitle)}</em></p>` : ''}<p>By <a href="/about/">Amitabh Chondro Roy</a>, Architectural Designer &amp; Urban Planning Researcher · Published ${escapeHtml(post.date)}${post.updated ? ` · Updated ${escapeHtml(post.updated)}` : ''}</p>${markdownToSimpleHtml(post.body)}<h2>Related essays</h2><ul>${relatedPosts(journalPosts, post).map((related) => `<li><a href="/blogs/${escapeHtml(related.slug)}/">${escapeHtml(related.title)}</a></li>`).join('')}</ul></article>`,
  });
}

for (const route of routes) {
  const targetPath = path.join(DIST_DIR, route.outFile);
  await mkdir(path.dirname(targetPath), { recursive: true });
  const rendered = buildRouteHtml(baseTemplate, route);
  await writeFile(targetPath, rendered, 'utf8');
}

console.log(`Pre-rendered ${routes.length} static HTML routes into dist/`);
