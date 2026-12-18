import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Fades and lifts blocks into place as they scroll into view, on every page.
 * Only blocks that start below the fold are hidden, only after the page has
 * rendered, and only with opacity and translate, so first paint, search
 * indexing and layout are unaffected. Skipped for reduced motion.
 */
const TARGETS = [
  'main h2',
  'main h3',
  'main article',
  'main figure',
  'main section ul > li',
  'main section ol > li',
  'main section form',
  'main section .rounded-card',
  'main section table',
].join(',');

export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add('is-shown');
          window.setTimeout(() => el.classList.remove('sr-hide', 'is-shown'), 900);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Skip anything already on screen, inside the header or footer,
        // or handled by another effect.
        if (el.closest('.fx-rise, .sr-hide, header, footer, [data-no-reveal]')) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
        // Stagger siblings that arrive together.
        const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        el.style.setProperty('--sr-delay', `${Math.min(index, 4) * 80}ms`);
        el.classList.add('sr-hide');
        io.observe(el);
      });
    };

    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(scan, 120);
    };
    schedule();
    const main = document.getElementById('main-content');
    const mo = main ? new MutationObserver(schedule) : null;
    if (main && mo) mo.observe(main, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timer);
      mo?.disconnect();
      io.disconnect();
      document.querySelectorAll('.sr-hide').forEach((el) => el.classList.remove('sr-hide', 'is-shown'));
    };
  }, [pathname]);
}
