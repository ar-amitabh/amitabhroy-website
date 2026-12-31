import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { coverProps } from '../../lib/images';
import { DrawLine, Reveal } from '../brand/Motion';
import type { PortfolioProject } from '../../data/projects';

export const sheetNumber = (index: number) => `A-${String(index + 1).padStart(2, '0')}`;

/** Maps and boards must never be cropped; renders fill their frame. */
export const isBoard = (project: PortfolioProject) => project.slug === 'renewal-of-public-realm-dinajpur';

interface Props {
  project: PortfolioProject;
  index: number;
  ratio?: string;
  headingLevel?: 'h2' | 'h3';
  /** Width the picture is shown at, for the browser to pick a file. */
  sizes?: string;
  /** Set on a sheet that is visible as soon as the page opens. */
  priority?: boolean;
}

export default function ProjectSheet({ project, index, ratio = 'aspect-[3/2]', headingLevel = 'h3', sizes = '(min-width: 768px) 50vw, 100vw', priority = false }: Props) {
  const Heading = headingLevel;
  return (
    <article className="group">
      <Link to={`/work/${project.slug}/`} className="block">
        <Reveal>
        <div className={`overflow-hidden ${isBoard(project) ? 'bg-white' : 'bg-paper-raised'}`}>
          <img
            src={project.image}
            alt={project.imageAlt}
            {...coverProps(project.image)}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className={`w-full ${ratio} ${
              isBoard(project)
                ? 'object-contain p-3'
                : 'fx-drift object-cover transition-transform duration-700 group-hover:scale-[1.02]'
            }`}
          />
        </div>
        </Reveal>
        <DrawLine className="mt-3" />
        <div className="grid grid-cols-[4.5rem_1fr_auto] pt-3">
          <span className="font-mono text-sm text-graphite-soft">{sheetNumber(index)}</span>
          <div>
            <Heading className="font-serif text-3xl leading-tight text-graphite group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
              {project.title}
            </Heading>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-graphite-soft">
              <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
              {project.location}, {project.year}
            </p>
          </div>
          <ArrowUpRight
            size={26}
            strokeWidth={1.25}
            aria-hidden="true"
            className="ml-3 text-graphite transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </article>
  );
}
