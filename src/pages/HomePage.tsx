import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Mail, Search, Users, Wind } from 'lucide-react';
import { DrawLine } from '../components/brand/Motion';
import SEO from '../components/SEO';
import Hero from '../components/brand/Hero';
import ProjectSheet from '../components/portfolio/ProjectSheet';
import ProjectIndex from '../components/portfolio/ProjectIndex';
import { portfolioProjects } from '../data/projects';
import { getJournalPosts } from '../data/journal';

// Full-width sheets; on phones the frame is taller than the picture.
const WIDE_SHEET = '(min-width: 1440px) 1312px, (min-width: 768px) 100vw, 133vw';

const principles = [
  {
    icon: Users,
    title: 'Designed around everyday experience',
    description:
      'Workplaces, hospitals and neighbourhoods begin with the people who use them: visual relief, comfort, acoustic calm and social connection.',
  },
  {
    icon: Wind,
    title: 'Shaped by sun, wind and monsoon rain',
    description:
      'Orientation, shallow floor plates, solar shading, verandahs and planted courtyards work with Bangladesh’s climate before mechanical cooling takes over.',
  },
  {
    icon: Search,
    title: 'Grounded in evidence and site analysis',
    description:
      'Occupant surveys, microclimate studies and post-occupancy frameworks keep design claims honest.',
  },
];

export default function HomePage() {
  const recentPosts = getJournalPosts().slice(0, 5);

  return (
    <div className="bg-paper text-graphite">
      <SEO
        title="Home"
        description="Amitabh Chondro Roy is an architectural designer and urban planning researcher in Bangladesh, focused on climate-responsive design and healthy cities."
        path="/"
        profilePage
      />

      <Hero />

      <section id="selected-work" className="brand-section scroll-mt-20">
        <div className="brand-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="type-h2 text-graphite">Selected projects</h2>
            <Link to="/work/" className="link-underline min-h-[44px] text-sm">
              All projects
            </Link>
          </div>
          <div className="space-y-14">
            <ProjectSheet project={portfolioProjects[0]} index={0} ratio="aspect-[4/3] md:aspect-[16/8]" sizes={WIDE_SHEET} />
            <ProjectSheet project={portfolioProjects[1]} index={1} ratio="aspect-[16/9] md:aspect-[16/8]" sizes={WIDE_SHEET} />
            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
              <ProjectSheet project={portfolioProjects[2]} index={2} />
              <ProjectSheet project={portfolioProjects[3]} index={3} />
            </div>
          </div>
          <div className="mt-20">
            <h2 className="mb-6 font-serif text-3xl text-graphite">Project index</h2>
            <ProjectIndex />
          </div>
        </div>
      </section>

      <section id="approach" className="brand-section border-y border-stone bg-paper-raised">
        <div className="brand-container">
          <h2 className="type-h2 max-w-3xl text-graphite">How I design</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((item, i) => (
              <div key={item.title} className={`group fx-rise ${i === 1 ? 'fx-rise-2' : i === 2 ? 'fx-rise-3' : ''}`}>
                <DrawLine />
                <item.icon size={36} strokeWidth={1} aria-hidden="true" className="fx-icon mb-4 mt-6 text-terracotta" />
                <h3 className="font-serif text-3xl leading-tight text-graphite">{item.title}</h3>
                <p className="mt-4 text-base leading-[1.65] text-graphite-soft">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESEARCH & WRITING: thesis + latest essays */}
      <section id="research-teaser" className="brand-section border-b border-stone">
        <div className="brand-container">
          <div>
            <div className="mb-12 max-w-3xl">
              <h2 className="type-h1 text-graphite">
                Research and writing
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="fx-rise flex flex-col rounded-card border border-stone bg-paper-raised p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag-pill">B.Arch Thesis · 2021 / Rev. 2026</span>
                <span className="type-label text-graphite-soft">DOI 10.5281/zenodo.23915357</span>
              </div>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-graphite sm:text-4xl">
                Designing a Human-Centred Work Environment for the Employee of Rangpur Hi-Tech Park
              </h3>
              <p className="mt-4 text-base leading-[1.65] text-graphite-soft">
                I surveyed 30 IT/ITES employees from 9 companies. Light, ventilation and greenery scored
                lowest in their current workplaces (2.93 out of 5), and the thesis turns the answers into
                an 18-attribute design framework. On average they rated the proposed workplace 4.07 out
                of 5, against 3.12 for their current one. These are ratings of an imagined design, not
                measured gains.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-stone pt-5">
                <Link to="/research/" className="link-underline text-sm">
                  Survey dashboard &amp; data
                  <ArrowRight size={15} strokeWidth={1.5} />
                </Link>
                <a
                  href="https://doi.org/10.5281/zenodo.23915357"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm"
                >
                  Read on Zenodo
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              </div>
              <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-stone pt-5">
                <div>
                  <dt className="type-label text-graphite-soft">Surveyed</dt>
                  <dd className="mt-1 font-mono text-lg text-graphite">30 people</dd>
                </div>
                <div>
                  <dt className="type-label text-graphite-soft">Mean rating, of 5</dt>
                  <dd className="mt-1 font-mono text-lg text-graphite">3.12 to 4.07</dd>
                </div>
                <div>
                  <dt className="type-label text-graphite-soft">Framework</dt>
                  <dd className="mt-1 font-mono text-lg text-graphite">18 attributes</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="type-label text-graphite-soft">Latest essays</span>
                <Link to="/blogs/" className="link-underline text-xs">
                  All essays <ArrowRight size={13} strokeWidth={1.5} />
                </Link>
              </div>
              <div className="divide-y divide-stone border-y border-stone">
                {recentPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blogs/${encodeURIComponent(post.slug)}/`}
                    className="group flex items-baseline justify-between gap-4 py-5"
                  >
                    <div>
                      <p className="type-label text-forest-deep">{post.category}</p>
                      <p className="mt-1 font-serif text-2xl leading-snug text-graphite group-hover:text-forest-deep">
                        {post.title}
                      </p>
                    </div>
                    <span className="type-label shrink-0 text-graphite-soft">
                      {post.readingMinutes} min
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT */}
      <section id="about-teaser" className="brand-section border-b border-stone bg-paper-raised">
        <div className="brand-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="fx-rise mx-auto max-w-sm overflow-hidden border border-stone bg-paper lg:mx-0">
                <img
                  src="/amitabh-chondro-roy-architect-portrait.jpg"
                  alt="Portrait of Amitabh Chondro Roy, architectural designer and urban planning researcher"
                  width={847}
                  height={1024}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-[50%_15%]"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <div>
                <h2 className="type-h1 text-graphite">
                  About
                </h2>
              </div>
              <p className="type-body-lg mt-6 max-w-[62ch] text-graphite">
                I am an architectural designer and urban-planning researcher in Bangladesh exploring how daylight,
                natural ventilation, courtyards and biophilic design improve human wellbeing. A B.Arch
                graduate of HSTU and a 2026 Open Doors Diploma of High Achievement recipient in
                Urbanism, I work across architectural practice, environmental analysis and
                evidence-based urban research.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/about/" className="btn-primary">
                  Biography &amp; CV
                  <ArrowRight size={16} strokeWidth={1.5} className="btn-arrow" />
                </Link>
                <a
                  href="/cv/Amitabh_Chondro_Roy_Academic_CV.pdf"
                  download="Amitabh_Chondro_Roy_Academic_CV.pdf"
                  className="btn-secondary"
                >
                  <Download size={16} strokeWidth={1.5} />
                  Academic CV (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section id="contact-band" className="brand-section">
        <div className="brand-container">
          <div className="fx-rise rounded-card border border-stone bg-paper-raised p-8 sm:p-14 lg:p-20">
            <p className="type-label mb-4 text-forest-deep">
              Collaborations · Academic Research · Commissions
            </p>
            <h2 className="type-display-xl max-w-4xl text-graphite">
              Let’s talk about your next project.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/contact/" className="btn-primary">
                Get in touch
                <ArrowRight size={16} strokeWidth={1.5} className="btn-arrow" />
              </Link>
              <a href="mailto:arc.mit07@gmail.com" className="btn-secondary">
                <Mail size={16} strokeWidth={1.5} />
                arc.mit07@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
