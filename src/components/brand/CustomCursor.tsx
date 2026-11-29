import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Small dot cursor that follows the pointer on fine-pointer desktops.
 *
 * The badge no longer follows the cursor: it is a small static pill anchored
 * 12px inside the bottom-right corner of whichever [data-cursor] image/card
 * is hovered, so it can never straddle the image edge. It re-anchors on
 * scroll/resize while the image stays hovered. Its label follows the
 * hovered element's data-cursor value: "view" -> View, "read" -> Read.
 */
export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  // Offsets of the badge from the viewport's right/bottom edges, so the
  // pill stays glued to the hovered image's bottom-right corner.
  const [viewAnchor, setViewAnchor] = useState<{ right: number; bottom: number } | null>(null);
  const [viewLabel, setViewLabel] = useState('View');
  const viewLabelRef = useRef('View');
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const viewElRef = useRef<HTMLElement | null>(null);
  const viewAnchorRef = useRef<{ right: number; bottom: number } | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const updateMedia = () => setEnabled(media.matches);
    updateMedia();
    media.addEventListener('change', updateMedia);
    return () => media.removeEventListener('change', updateMedia);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const anchorTo = (el: HTMLElement | null) => {
      if (!el) {
        if (viewAnchorRef.current !== null) {
          viewAnchorRef.current = null;
          setViewAnchor(null);
        }
        return;
      }
      const rect = el.getBoundingClientRect();
      // 12px inset from the image's right and bottom edges; the pill is
      // ~64px wide / ~30px tall, so it sits fully inside the image.
      const next = {
        right: Math.max(12, window.innerWidth - rect.right + 12),
        bottom: Math.max(12, window.innerHeight - rect.bottom + 12),
      };
      const prev = viewAnchorRef.current;
      if (!prev || prev.right !== next.right || prev.bottom !== next.bottom) {
        viewAnchorRef.current = next;
        setViewAnchor(next);
      }
    };

    const onPointerMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const viewEl = target?.closest?.('[data-cursor]') as HTMLElement | null;
      if (viewEl !== viewElRef.current) {
        viewElRef.current = viewEl;
        const label = viewEl?.dataset?.cursor === 'read' ? 'Read' : 'View';
        if (label !== viewLabelRef.current) {
          viewLabelRef.current = label;
          setViewLabel(label);
        }
      }
      anchorTo(viewEl);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${event.clientX - 5}px, ${event.clientY - 5}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      viewElRef.current = null;
      setIsVisible(false);
      anchorTo(null);
    };

    // Keep the pill glued to the image while the page scrolls under it.
    const onScrollOrResize = () => anchorTo(viewElRef.current);

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
    window.addEventListener('resize', onScrollOrResize);
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScrollOrResize, { capture: true });
      window.removeEventListener('resize', onScrollOrResize);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{
          width: '10px',
          height: '10px',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
        className={`pointer-events-none fixed left-0 top-0 z-[80] flex items-center justify-center rounded-full bg-forest text-paper transition-opacity duration-200 ease-out will-change-transform ${
          !isVisible ? 'opacity-0' : 'opacity-75'
        }`}
      />
      {viewAnchor && (
        <div
          aria-hidden="true"
          style={{ right: `${viewAnchor.right}px`, bottom: `${viewAnchor.bottom}px` }}
          className="pointer-events-none fixed z-[79] flex items-center rounded-full bg-forest px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-paper shadow-subtle"
        >
          {viewLabel}
        </div>
      )}
    </>
  );
}
