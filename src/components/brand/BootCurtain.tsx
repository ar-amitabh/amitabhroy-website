import { useEffect } from 'react';

const CURTAIN_ID = 'boot-curtain';
/** Hard ceiling: the curtain can never stick longer than this. */
const MAX_WAIT_MS = 2500;
const FADE_MS = 350;

function removeCurtain(immediate: boolean) {
  const el = document.getElementById(CURTAIN_ID);
  if (!el) return;
  document.body.style.overflow = '';
  if (immediate) {
    el.remove();
    return;
  }
  el.style.transition = `opacity ${FADE_MS}ms ease-out`;
  el.style.opacity = '0';
  window.setTimeout(() => el.remove(), FADE_MS + 50);
}

/**
 * Lifts the static boot curtain from index.html once the first paint is
 * actually ready: webfonts loaded and the hero poster decoded. The curtain
 * itself is plain HTML/CSS, so it covers the pre-rendered text even before
 * React mounts; this component only decides when it may go. With reduced
 * motion it is removed immediately, and a 2.5s timeout guarantees it never
 * sticks on a slow connection (index.html has a 4s safety net as well).
 */
export default function BootCurtain() {
  useEffect(() => {
    const el = document.getElementById(CURTAIN_ID);
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      removeCurtain(true);
      return;
    }

    // Lock scroll while the curtain is up so the page can't be seen
    // mid-load underneath it.
    document.body.style.overflow = 'hidden';

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      removeCurtain(false);
    };

    const fontReady =
      typeof document.fonts !== 'undefined'
        ? document.fonts.ready.then(
            () => undefined,
            () => undefined,
          )
        : Promise.resolve();

    const imageReady = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = '/hero-courtyard-poster.webp';
      if (typeof img.decode === 'function') {
        img.decode().then(
          () => resolve(),
          () => undefined,
        );
      }
    });

    const timeout = window.setTimeout(finish, MAX_WAIT_MS);
    Promise.all([fontReady, imageReady]).then(() => {
      window.clearTimeout(timeout);
      finish();
    });

    return () => window.clearTimeout(timeout);
  }, []);

  return null;
}
