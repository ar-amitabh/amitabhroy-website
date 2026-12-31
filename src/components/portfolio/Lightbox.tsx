import { useEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

/** An image that opens full screen; click again to see drawings at actual size. */
interface Props {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
  /** Set on the first image of a page so it is not lazy-loaded. */
  priority?: boolean;
  /** Corner icon; turn off where it would cover a small image. */
  badge?: boolean;
}

export default function ZoomImage({ src, alt, className, width, height, srcSet, sizes, priority, badge = true }: Props) {
  const [open, setOpen] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = openRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      // The close button is the only control, so keep focus on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={openRef}
        type="button"
        onClick={() => {
          setActualSize(false);
          setOpen(true);
        }}
        aria-label={`Open full screen: ${alt}`}
        className="group relative block w-full cursor-zoom-in"
      >
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className={className}
        />
        {badge && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-card bg-[#F6F4EF]/90 text-[#1E2021] transition-transform group-hover:scale-110"
          >
            <Maximize2 size={18} strokeWidth={1.5} />
          </span>
        )}
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-[90] bg-[#1E2021]/95">
          <div className="h-full w-full overflow-auto p-4 pt-20">
            <img
              src={src}
              alt={alt}
              onClick={() => setActualSize((v) => !v)}
              className={
                actualSize ? 'mx-auto max-w-none cursor-zoom-out' : 'mx-auto h-full w-full cursor-zoom-in object-contain'
              }
            />
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-card bg-[#F6F4EF] text-[#1E2021]"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </>
  );
}
