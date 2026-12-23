import { ArrowRight, BookOpen } from 'lucide-react';

// Side projects that live outside the architecture case studies.
// IELTS Sprint is a static page in public/ielts-sprint/, so it uses a plain
// <a> link (a full page load), not a router <Link>.
const otherWorks = [
  {
    title: 'IELTS Sprint',
    href: '/ielts-sprint/',
    summary:
      'A free study guide for IELTS students moving from band 6 to 7.5: expert tips for all four skills, band 7 writing templates, a 12-day plan, practice quizzes, listening drills and a band score calculator.',
    tags: ['Education', 'Study guide', 'Free tool'],
  },
];

export default function OtherWorks() {
  return (
    <section
      id="other-works"
      aria-labelledby="other-works-heading"
      className="brand-section scroll-mt-24 border-t border-stone bg-paper text-graphite"
    >
      <div className="brand-container">
        <div className="mb-10 border-b border-stone pb-8">
          <p className="type-label mb-3 text-forest-deep">Side projects</p>
          <h2 id="other-works-heading" className="type-h2 text-graphite">
            Other <span className="accent-italic">works</span>
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-graphite-soft">
            Things I build outside architecture and planning.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {otherWorks.map((work) => (
            <li key={work.href}>
              <article className="flex h-full flex-col border border-stone bg-paper-raised p-6">
                <BookOpen aria-hidden="true" className="mb-4 h-7 w-7 text-forest-deep" />
                <h3 className="font-serif text-2xl text-graphite">{work.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite-soft">{work.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={work.href} className="btn-secondary mt-6 self-start">
                  Open {work.title}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
