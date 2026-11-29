import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';

const NAME_TEXT = 'Amitabh Chondro Roy';
const TITLE_TEXT = 'ARCHITECT & URBAN PLANNING RESEARCHER';
const SUBTITLE_TEXT =
  'Human-centred, climate-responsive and sustainable design, informed by architecture, urban planning and research.';

/**
 * Renders every character in the DOM from the start so there is zero layout shift
 * and search engines / No-JS visitors have the complete text in the initial HTML.
 * Words are wrapped in `whitespace-nowrap` spans so line breaks are fixed from frame 0,
 * and individual character spans toggle opacity from 0 to 1.
 *
 * The old letter-by-letter typing effect is gone: the hero now reveals as
 * whole blocks (see the staggered variants below), so the name is never
 * seen half-typed.
 */
function CharacterStream({
  text,
  revealedCount,
  showCaret,
  caretPhase,
}: {
  text: string;
  revealedCount: number;
  showCaret: boolean;
  caretPhase: 'solid' | 'blinking' | 'fading' | 'hidden';
}) {
  const tokens = text.split(/(\s+)/);
  let globalIndex = 0;

  const caretElement = (
    <span
      aria-hidden="true"
      className={`tw-caret inline-block w-[2px] h-[0.88em] bg-[#A3B09C] align-baseline ml-[2px] -mb-[0.08em] transition-opacity duration-300 ${
        caretPhase === 'blinking'
          ? 'animate-[caretBlink_420ms_steps(2,start)_infinite]'
          : caretPhase === 'fading'
            ? 'opacity-0'
            : 'opacity-100'
      }`}
    />
  );

  return (
    <span aria-hidden="true" className="relative inline">
      {showCaret && revealedCount === 0 && caretElement}
      {tokens.map((token, tokenIdx) => {
        const isSpace = /^\s+$/.test(token);
        const chars = Array.from(token);

        return (
          <span
            key={tokenIdx}
            className={isSpace ? 'inline' : 'inline-block whitespace-nowrap'}
          >
            {chars.map((char, charIdx) => {
              const idx = globalIndex++;
              const isRevealed = idx < revealedCount;
              const isCaretHere = showCaret && revealedCount === idx + 1;

              return (
                <span key={charIdx} className="inline">
                  <span
                    className={`tw-char inline transition-opacity duration-75 ${
                      isRevealed ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                  {isCaretHere && caretElement}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

/* Staggered block entrance: name, title, subtitle, buttons, scroll cue —
   each 0.5s, 12px rise, 0.08s apart. Fast on purpose: the curtain already
   covered the wait, so the hero should arrive, not dawdle. */
const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroVideoSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax: the poster drifts down and zooms slightly while the
  // copy rises and fades, so the hero feels deep instead of flat.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="home"
      aria-label="Introduction"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#1E2021] select-none sm:select-auto"
    >
      {/* Full-Screen Architectural Hero Image (WebP with JPG fallback, fetchpriority="high").
          Settles from scale 1.06 on load; parallax (outer wrapper) is separate
          so the two transforms never fight. */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute -inset-y-[10%] inset-x-0"
      >
        <picture className="block h-full w-full">
          <source srcSet="/hero-courtyard-poster.webp" type="image/webp" />
          <motion.img
            src="/hero-courtyard-poster.jpg"
            alt="Human-Centered Work Environment at Rangpur Hi-Tech Park — shaded central courtyard, water plaza and planted terraces"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            initial={reduceMotion ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </motion.div>

      {/* Legibility Gradients (WCAG >= 4.5:1 while keeping building & people clear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            'linear-gradient(to top, rgba(30, 32, 33, 0.82) 0%, rgba(30, 32, 33, 0.55) 32%, rgba(30, 32, 33, 0.12) 58%, rgba(30, 32, 33, 0) 72%)',
            'linear-gradient(to right, rgba(30, 32, 33, 0.5) 0%, rgba(30, 32, 33, 0.18) 45%, rgba(30, 32, 33, 0) 70%)',
            'linear-gradient(to bottom, rgba(30, 32, 33, 0.45) 0%, rgba(30, 32, 33, 0) 16%)',
          ].join(', '),
        }}
      />

      {/* Bottom-left placement on 12-column grid: 20px side margin mobile, 64px desktop, 96px above bottom.
          This wrapper is also the stagger parent (containerVariants carries
          no visual values, so it never fights the parallax y/opacity above). */}
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate="show"
        style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-24 pt-28 lg:px-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-10">
            {/* 1. Name in Instrument Serif, clamp(3.5rem, 9vw, 9rem), Paper #F6F4EF */}
            <motion.h1
              variants={itemVariants}
              aria-label={NAME_TEXT}
              className="font-serif font-normal tracking-[-0.02em] text-[#F6F4EF] leading-[0.98]"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)' }}
            >
              <CharacterStream
                text={NAME_TEXT}
                revealedCount={NAME_TEXT.length}
                showCaret={false}
                caretPhase="hidden"
              />
            </motion.h1>

            {/* 2. Title in DM Mono, uppercase, 0.08em letter spacing, 14px, Paper #F6F4EF */}
            <motion.p
              variants={itemVariants}
              aria-label={TITLE_TEXT}
              className="mt-4 font-mono text-[14px] uppercase tracking-[0.08em] text-[#F6F4EF]"
            >
              <CharacterStream
                text={TITLE_TEXT}
                revealedCount={TITLE_TEXT.length}
                showCaret={false}
                caretPhase="hidden"
              />
            </motion.p>

            {/* 3. Subtitle in Manrope 400, 18-20px, max-width 560px, Paper #F6F4EF */}
            <motion.p
              variants={itemVariants}
              aria-label={SUBTITLE_TEXT}
              className="mt-3 max-w-[560px] font-sans font-normal leading-[1.6] text-[#F6F4EF]"
              style={{ fontSize: 'clamp(1.125rem, 1.35vw, 1.25rem)' }}
            >
              <CharacterStream
                text={SUBTITLE_TEXT}
                revealedCount={SUBTITLE_TEXT.length}
                showCaret={false}
                caretPhase="hidden"
              />
            </motion.p>

            {/* 4. Buttons ("View work" primary & "Download CV" secondary) */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/work"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-pill bg-[#627363] px-7 py-3 font-sans text-[15px] font-medium text-[#F6F4EF] transition-colors hover:bg-[#4F5E50]"
              >
                View work
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a
                href="/cv/Amitabh_Chondro_Roy_Academic_CV.pdf"
                download="Amitabh_Chondro_Roy_Academic_CV.pdf"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-pill border border-[#F6F4EF]/55 bg-[#1E2021]/70 px-7 py-3 font-sans text-[15px] font-medium text-[#F6F4EF] transition-colors hover:border-[#F6F4EF] hover:bg-[#1E2021]/85"
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>
          </div>
        </div>

        {/* Small scroll cue at bottom */}
        <motion.a
          variants={itemVariants}
          href="#selected-work"
          aria-label="Scroll to selected work"
          className="absolute bottom-7 left-5 lg:left-16 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F6F4EF]/80 transition-colors duration-[350ms] ease-out hover:text-[#F6F4EF]"
        >
          <span>Scroll</span>
          <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  );
}
