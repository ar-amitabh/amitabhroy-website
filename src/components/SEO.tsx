import { Helmet } from 'react-helmet-async';
import { imageSize } from '../lib/images';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: string;
  keywords?: string;
  profilePage?: boolean;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const SECTION_LABELS: Record<string, string> = {
  about: 'About',
  work: 'Work & Case Studies',
  research: 'Research & Publications',
  blogs: 'Journal',
  contact: 'Contact',
};

/**
 * Search results cut titles at about 60 characters, so the author's name is
 * added in full, in short or not at all, whichever fits.
 * scripts/prerender-routes.mjs applies the same rule.
 */
function withAuthor(title: string, siteName: string): string {
  if (title.includes(siteName)) return title;
  const full = `${title} | ${siteName}`;
  if (full.length <= 60) return full;
  const short = `${title} | Amitabh Roy`;
  return short.length <= 65 ? short : title;
}

const DEFAULT_IMAGE = '/og-image.jpg';

export default function SEO({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  imageAlt,
  type = 'website',
  keywords,
  profilePage = false,
  noindex = false,
  jsonLd,
}: SEOProps) {
  const siteName = 'Amitabh Chondro Roy';
  const fullTitle =
    title === 'Home'
      ? 'Amitabh Chondro Roy | Architectural Designer & Urban Planning Researcher, Bangladesh'
      : withAuthor(title, siteName);
  const siteUrl = 'https://amitabhroy.bd';
  // Every page's one address ends in a slash (https://amitabhroy.bd/about/),
  // matching the folder it is served from, sitemap.xml and .htaccess.
  const canonicalPath = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
  const fullUrl = `${siteUrl}${canonicalPath}`;
  const imageUrl = image.startsWith('http') ? image : `${siteUrl}${image}`;
  // Only state the picture's size when it is known to be right.
  const ogSize = image === DEFAULT_IMAGE ? { width: 1200, height: 630 } : imageSize(image);
  const resolvedImageAlt =
    imageAlt || 'Amitabh Chondro Roy — Architectural Designer and Urban Planning Researcher';

  const profileStructuredData = profilePage
    ? {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        dateModified: '2026-12-31T00:00:00+06:00',
        mainEntity: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: siteName,
          alternateName: ['Amitabh Roy'],
          givenName: 'Amitabh',
          additionalName: 'Chondro',
          familyName: 'Roy',
          url: siteUrl,
          image: imageUrl,
          jobTitle: ['Architectural Designer', 'Urban Planning Researcher'],
          description:
            'Amitabh Chondro Roy (Amitabh Roy) is an architectural designer and urban-planning researcher focused on human-centred design, climate-responsive architecture, environmental analysis, and sustainable urban development.',
          alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: 'Hajee Mohammad Danesh Science and Technology University',
          },
          knowsAbout: [
            'Architecture',
            'Urban and regional planning',
            'Human-centred design',
            'Climate-responsive architecture',
            'Sustainable urban development',
            'Environmental analysis',
          ],
          sameAs: [
            'https://scholar.google.com/citations?user=Ab1Q_FAAAAAJ&hl=en',
            'https://orcid.org/0009-0004-6847-0225',
            'https://www.researchgate.net/profile/Amitabh-Chondro-Roy',
            'https://doi.org/10.5281/zenodo.23915357',
            'https://linkedin.com/in/aramitabh',
            'https://github.com/ar-amitabh',
            'https://www.behance.net/aramitabh',
            'https://independent.academia.edu/AmitabhROy11',
            'https://www.youtube.com/@UrbanThoughtCast',
            'https://www.facebook.com/aramitabh',
            'https://x.com/ArAmitabh',
          ],
        },
      }
    : null;

  const segments = canonicalPath.split('/').filter(Boolean);
  const breadcrumbStructuredData =
    !noindex && segments.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${siteUrl}/`,
            },
            ...segments.map((seg, idx) => {
              const isLast = idx === segments.length - 1;
              const itemPath = `/${segments.slice(0, idx + 1).join('/')}/`;
              const label = isLast
                ? title.replace(/\s*\|\s*Amitabh Chondro Roy.*$/i, '')
                : SECTION_LABELS[seg] || seg;
              return {
                '@type': 'ListItem',
                position: idx + 2,
                name: label,
                item: `${siteUrl}${itemPath}`,
              };
            }),
          ],
        }
      : null;

  const customSchemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      <meta property="og:type" content={profilePage ? 'profile' : type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={imageUrl} />
      {ogSize && <meta property="og:image:width" content={String(ogSize.width)} />}
      {ogSize && <meta property="og:image:height" content={String(ogSize.height)} />}
      <meta property="og:image:alt" content={resolvedImageAlt} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={resolvedImageAlt} />

      <link rel="canonical" href={fullUrl} />
      <meta
        name="keywords"
        content={
          keywords ??
          'Amitabh Chondro Roy, Amitabh Roy, architectural designer, urban planning, sustainable design, climate-responsive architecture, Bangladesh'
        }
      />
      <meta name="author" content={siteName} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="language" content="English" />
      {profileStructuredData && (
        <script type="application/ld+json">{JSON.stringify(profileStructuredData)}</script>
      )}
      {breadcrumbStructuredData && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbStructuredData)}</script>
      )}
      {customSchemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
