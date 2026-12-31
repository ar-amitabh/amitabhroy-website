import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, ChevronDown, Compass, Download, GraduationCap, BadgeCheck } from 'lucide-react';

const titleBlock = [
  { icon: Compass, label: 'Practice', value: 'Architecture and urban planning research' },
  { icon: BadgeCheck, label: 'Role', value: 'Architectural Designer, Abode Engineers' },
  { icon: GraduationCap, label: 'Degree', value: 'B.Arch, HSTU' },
  { icon: Award, label: 'Recognition', value: 'Open Doors 2026, Diploma of High Achievement' },
];

/** Full-bleed render with the credentials set out as a drawing title block. */
export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-label="Introduction" className="flex min-h-[100svh] flex-col bg-[#1E2021] pt-20 text-[#F6F4EF]">
      <div className="relative flex min-h-[30rem] flex-1 items-end overflow-hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet="/hero-courtyard-mobile.webp" type="image/webp" />
          <source srcSet="/hero-courtyard-poster.webp" type="image/webp" />
          <img
            src="/hero-courtyard-poster.jpg"
            alt="Rangpur Hi-Tech Park proposal: central courtyard, water body and planted terraces"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E2021]/90 via-[#1E2021]/35 to-transparent"
        />
        <div className="brand-container relative pb-10 pt-24">
          <h1
            className="font-serif leading-[0.92] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3.25rem, 11vw, 9.5rem)' }}
          >
            {['Amitabh', 'Chondro Roy'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduceMotion ? false : { y: '35%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}{' '}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">
            Climate-responsive, human-centred architecture and urban research from northern Bangladesh.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/work/"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-card bg-[#F6F4EF] px-7 text-sm font-semibold text-[#1E2021] hover:bg-[#DCC7BC]"
            >
              View projects
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="/cv/Amitabh_Chondro_Roy_Academic_CV.pdf"
              download="Amitabh_Chondro_Roy_Academic_CV.pdf"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-card border border-[#F6F4EF]/60 px-7 text-sm font-semibold hover:border-[#F6F4EF]"
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
        <a
          href="#selected-work"
          aria-label="Scroll to selected projects"
          className="group absolute bottom-6 right-6 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F6F4EF]/60 md:inline-flex"
        >
          <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-y-1" />
        </a>
      </div>

      <dl className="grid grid-cols-2 border-t border-[#F6F4EF]/25 lg:grid-cols-4">
        {titleBlock.map((cell) => (
          <div key={cell.label} className="border-b border-r border-[#F6F4EF]/25 px-5 py-4 lg:border-b-0 lg:px-8">
            <dt className="flex items-center gap-2 font-mono text-xs text-[#A3B09C]">
              <cell.icon size={15} strokeWidth={1.5} aria-hidden="true" />
              {cell.label}
            </dt>
            <dd className="mt-1 text-sm leading-snug">{cell.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
