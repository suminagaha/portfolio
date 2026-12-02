import { FiArrowUpRight } from 'react-icons/fi';
import ProjectImage from './ProjectImage';
import StatusBadge from './StatusBadge';
import TechTag from './TechTag';

const MAX_TAGS = 5;

/**
 * Whole card is clickable via a "stretched" button on the title,
 * which keeps the markup valid and keyboard friendly.
 */
export default function ProjectCard({ project, index, onOpen }) {
  const visibleTags = project.tech.slice(0, MAX_TAGS);
  const hiddenCount = project.tech.length - visibleTags.length;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-accent-fg">
      <div className="relative overflow-hidden border-b border-border">
        <ProjectImage
          project={project}
          className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.status && <StatusBadge status={project.status} className="glass absolute top-4 right-4" />}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</p>
        <h3 className="mt-1 text-xl font-semibold">
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            className="text-left after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none"
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-0.5 text-sm font-medium text-accent-fg">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.length === 0 && <TechTag muted>Tech stack to be added</TechTag>}
            {visibleTags.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
            {hiddenCount > 0 && <TechTag muted>+{hiddenCount}</TechTag>}
          </ul>
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
          >
            <FiArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
