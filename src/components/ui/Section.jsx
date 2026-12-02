import Reveal from './Reveal';

/**
 * Shared wrapper for every page section: consistent spacing,
 * anchor id, and a numbered eyebrow + heading.
 */
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-20 sm:py-24 ${className}`}>
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl sm:mb-14">
          <p className="mb-3 flex items-center gap-3 font-mono text-xs tracking-wider text-accent-fg uppercase">
            <span>{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-accent-fg/50" />
            <span>{eyebrow}</span>
          </p>
          <h2 id={headingId} className="text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
