import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  Flag,
  Hash,
  Info,
  Lightbulb,
  MapPin,
  PenTool,
  Route,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, ReadingProgress } from '../brand/Motion';
import { portfolioProjects, type PortfolioProject } from '../../data/projects';
import BeforeAfterSlider from '../brand/BeforeAfterSlider';
import ProjectSheet, { isBoard, sheetNumber } from './ProjectSheet';
import ProjectIndex from './ProjectIndex';
import ZoomImage from './Lightbox';
import { coverProps } from '../../lib/images';

const factIcons: Record<string, LucideIcon> = {
  Sheet: Hash,
  Year: CalendarDays,
  Location: MapPin,
  Role: UserRound,
  Status: CheckCircle2,
};

interface WorkProps {
  activeProject?: PortfolioProject | null;
}

function CaseStudy({ project }: { project: PortfolioProject }) {
  const index = portfolioProjects.findIndex((p) => p.slug === project.slug);
  const nextIndex = (index + 1) % portfolioProjects.length;

  const facts = [
    { label: 'Sheet', value: sheetNumber(index) },
    { label: 'Year', value: project.year },
    { label: 'Location', value: project.location },
    { label: 'Role', value: project.role },
    { label: 'Status', value: project.status },
    // Year and location are already listed above.
    ...project.keyFacts.filter((f) => !['Year', 'Location'].includes(f.label)),
  ];

  const sections = [
    { icon: MapPin, label: 'Site and context', body: project.context },
    { icon: Lightbulb, label: 'Concept', body: project.concept },
    { icon: Route, label: 'Process', body: project.process },
    { icon: PenTool, label: 'Design', body: project.finalDesign },
    { icon: Flag, label: 'Outcome', body: project.impact },
  ];

  return (
    <article className="pb-20 text-graphite">
      <ReadingProgress />
      <div className={isBoard(project) ? 'bg-white' : 'bg-paper-raised'}>
        <ZoomImage
          src={project.image}
          alt={project.imageAlt}
          {...coverProps(project.image)}
          sizes="max(100vw, 456px)"
          priority
          /* Fixed height so the page does not jump while the image loads. */
          className={`h-[min(56.25vw,78svh)] min-h-[16rem] w-full ${
            isBoard(project) ? 'object-contain p-4' : 'object-cover'
          }`}
        />
      </div>

      <div className="brand-container">
        <header className="grid gap-10 py-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link to="/work/" className="link-underline min-h-[44px] text-sm">
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              All projects
            </Link>
            <h1 className="type-h1 mt-3">{project.title}</h1>
            <p className="type-body-lg mt-6 max-w-[60ch] text-graphite-soft">{project.overview}</p>
          </div>
          <dl className="self-start border-t border-graphite lg:col-span-5">
            {facts.map((fact) => {
              const Icon = factIcons[fact.label] ?? (fact.label === 'Typology' ? Building2 : Info);
              return (
                <div key={fact.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-stone py-3">
                  <dt className="flex items-center gap-2 self-start font-mono text-sm text-graphite-soft">
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
                    {fact.label}
                  </dt>
                  <dd className="text-sm">{fact.value}</dd>
                </div>
              );
            })}
          </dl>
        </header>

        <div className="border-t border-stone">
          {sections.map((section) => (
            <section key={section.label} className="grid gap-3 border-b border-stone py-8 lg:grid-cols-12 lg:gap-8">
              <h2 className="flex items-center gap-3 self-start font-serif text-3xl lg:col-span-4">
                <section.icon size={26} strokeWidth={1.25} aria-hidden="true" className="text-terracotta" />
                {section.label}
              </h2>
              <p className="max-w-[66ch] text-base leading-[1.75] text-graphite-soft lg:col-span-8">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="pt-16">
            <h2 className="type-h2 mb-8">Drawings and views</h2>
            <div className="space-y-14">
              {project.galleryImages.map((img, i, all) => (
                <Fragment key={img.src}>
                {img.group && img.group !== all[i - 1]?.group && (
                  <h3 className="font-serif text-3xl">{img.group}</h3>
                )}
                <figure className="fx-rise">
                  <Reveal className="bg-paper-raised">
                    <ZoomImage
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      srcSet={
                        img.src.endsWith('-1536.webp') && img.width > 1024
                          ? `${img.src.replace('-1536', '-1024')} 1024w, ${img.src} ${img.width}w`
                          : undefined
                      }
                      sizes="(min-width: 1440px) 1312px, 100vw"
                      className="h-auto w-full"
                    />
                  </Reveal>
                  <figcaption className="mt-3 border-t border-graphite pt-3 text-sm text-graphite-soft">
                    {img.caption}
                  </figcaption>
                </figure>
                </Fragment>
              ))}
            </div>
          </section>
        )}

        {project.slug === 'rangpur-hi-tech-park' && (
          <section className="pt-16">
            <h2 className="type-h2 mb-4">From masterplan to courtyard</h2>
            <BeforeAfterSlider
              beforeImage="/research/figures/proposed-masterplan-1536.webp"
              beforeLabel="Proposed masterplan, 8.59 acres"
              beforeAlt="Masterplan view of Rangpur Hi-Tech Park showing four blocks around a central courtyard"
              afterImage="/research/figures/courtyard-gathering-space-1536.webp"
              afterLabel="Courtyard experience"
              afterAlt="Human-level view of the shaded courtyard gathering space and water edge"
              caption="Rangpur Hi-Tech Park, B.Arch thesis by Amitabh Chondro Roy (2021, revised 2026)"
            />
          </section>
        )}

        <div className="mt-24 max-w-3xl">
          <p className="mb-4 text-sm text-graphite-soft">Next project</p>
          <ProjectSheet project={portfolioProjects[nextIndex]} index={nextIndex} headingLevel="h2" />
        </div>
      </div>
    </article>
  );
}

export default function Work({ activeProject = null }: WorkProps) {
  if (activeProject) return <CaseStudy key={activeProject.slug} project={activeProject} />;

  return (
    <section id="work" className="brand-section text-graphite">
      <div className="brand-container">
        <h1 className="type-h1">Projects</h1>
        <p className="type-body-lg mt-4 max-w-2xl text-graphite-soft">
          Academic, competition and professional work in architecture and urban planning.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {portfolioProjects.map((project, index) => (
            <ProjectSheet
              key={project.slug}
              project={project}
              index={index}
              headingLevel="h2"
              priority={index === 0}
            />
          ))}
        </div>
        <div className="mt-20">
          <h2 className="mb-6 font-serif text-3xl">Project index</h2>
          <ProjectIndex />
        </div>
      </div>
    </section>
  );
}
