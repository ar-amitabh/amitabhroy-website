import imageSizes from '../data/imageSizes.json';

type ImageSize = { width: number; height: number; sized: number[] };
const known = imageSizes as Record<string, ImageSize | undefined>;

/** Real size of a cover, when scripts/image-sizes.mjs has recorded it. */
export const imageSize = (src: string): ImageSize | undefined => known[src];

/**
 * width, height and srcset for a cover image. Without a record the browser
 * just gets the original file. scripts/prerender-routes.mjs builds the same
 * srcset for its preload tags.
 */
export function coverProps(src: string, fallback = { width: 1200, height: 800 }) {
  const size = known[src];
  if (!size) return fallback;
  const name = src.split('/').pop()?.replace(/\.\w+$/, '');
  const { width, height, sized } = size;
  return {
    width,
    height,
    srcSet: sized.length
      ? [...sized.map((w) => `/sized/${name}-${w}.webp ${w}w`), `${src} ${width}w`].join(', ')
      : undefined,
  };
}
