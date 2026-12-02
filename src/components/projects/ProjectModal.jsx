import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiExternalLink, FiInfo, FiX } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';
import { isLink } from '../../data/site';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import ProjectImage from './ProjectImage';
import StatusBadge from './StatusBadge';
import TechTag from './TechTag';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function ProjectLink({ href, icon: Icon, label, pendingLabel }) {
  if (isLink(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent-fg"
      >
        <Icon aria-hidden="true" className="size-4" />
        {label}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <span className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-border-strong px-4 text-sm text-subtle">
      <Icon aria-hidden="true" className="size-4" />
      {pendingLabel}
    </span>
  );
}

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = `project-${project.id}-title`;

  useLockBodyScroll(true);

  // Focus management: move focus in, trap Tab, close on Escape.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.querySelector('[data-autofocus]')?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll(FOCUSABLE)];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          aria-label="Close project details"
          className="glass absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full border border-border text-fg transition-colors hover:text-accent-fg"
        >
          <FiX className="size-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <ProjectImage project={project} eager className="aspect-[16/9] w-full border-b border-border" />

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={titleId} className="text-2xl font-bold sm:text-3xl">
                {project.title}
              </h2>
              <StatusBadge status={project.status} />
            </div>
            <p className="mt-1 font-medium text-accent-fg">{project.subtitle}</p>

            {project.statusNote && (
              <p className="mt-5 flex gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-sm leading-relaxed text-muted">
                <FiInfo aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
                {project.statusNote}
              </p>
            )}

            <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h3 className="mb-3 font-mono text-xs tracking-wider text-subtle uppercase">Key features</h3>
                <ul className="grid gap-2.5 text-sm text-fg">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-fg">
                        <FiCheck aria-hidden="true" className="size-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-mono text-xs tracking-wider text-subtle uppercase">Built with</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.length ? (
                    project.tech.map((tech) => <TechTag key={tech}>{tech}</TechTag>)
                  ) : (
                    <TechTag muted>Tech stack to be added</TechTag>
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
              <ProjectLink href={project.github} icon={FaGithub} label="View Code" pendingLabel="Repository coming soon" />
              <ProjectLink href={project.demo} icon={FiExternalLink} label="Live Demo" pendingLabel="Live demo coming soon" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
