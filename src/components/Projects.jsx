import { useCallback, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projectFilters, projects } from '../data/projects';
import ProjectCard from './projects/ProjectCard';
import ProjectModal from './projects/ProjectModal';
import Reveal from './ui/Reveal';
import Section from './ui/Section';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.categories.includes(activeFilter)),
    [activeFilter],
  );

  const openProject = useCallback((project, trigger) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelected(null);
    // Return focus to the card that opened the modal.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Featured projects"
      intro="A selection of academic and personal projects. Select any project to see its full feature list and the technologies behind it."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter.id;
            const count =
              filter.id === 'all'
                ? projects.length
                : projects.filter((p) => p.categories.includes(filter.id)).length;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'border-accent bg-accent text-white shadow-glow'
                    : 'border-border bg-surface text-muted hover:border-border-strong hover:text-fg'
                }`}
              >
                {filter.label}
                <span className={`font-mono text-[0.7rem] ${isActive ? 'text-white/75' : 'text-subtle'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
      </p>

      <motion.ul layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
                onOpen={openProject}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {createPortal(
        <AnimatePresence>
          {selected && <ProjectModal key={selected.id} project={selected} onClose={closeProject} />}
        </AnimatePresence>,
        document.body,
      )}
    </Section>
  );
}
