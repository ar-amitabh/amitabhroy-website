import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { portfolioProjects } from '../../data/projects';
import { coverProps } from '../../lib/images';
import { sheetNumber } from './ProjectSheet';

/** The drawing list: every project on one line. */
export default function ProjectIndex() {
  return (
    <ul className="border-t border-graphite">
      {portfolioProjects.map((project, index) => (
        <li key={project.slug} className="border-b border-stone">
          <Link
            to={`/work/${project.slug}/`}
            className="group grid min-h-[72px] grid-cols-[4.5rem_1fr_1.5rem] items-center gap-x-4 py-3 hover:bg-paper-raised md:grid-cols-[4.5rem_1fr_6rem_12rem_4rem_1.5rem]"
          >
            <span className="font-mono text-sm text-graphite-soft">{sheetNumber(index)}</span>
            <span className="fx-row-title font-serif text-2xl leading-tight text-graphite">{project.title}</span>
            {/* Thumbnail appears on hover or keyboard focus. */}
            <img
              src={project.image}
              alt=""
              {...coverProps(project.image)}
              sizes="96px"
              loading="lazy"
              className="hidden h-14 w-24 object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
            />
            <span className="hidden text-sm text-graphite-soft md:block">{project.category}</span>
            <span className="hidden text-right font-mono text-sm text-graphite-soft md:block">
              {project.year.slice(0, 4)}
            </span>
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-graphite transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
