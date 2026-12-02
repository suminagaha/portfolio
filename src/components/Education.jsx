import { FiBookOpen, FiCode } from 'react-icons/fi';
import { education } from '../data/site';
import Reveal from './ui/Reveal';
import Section from './ui/Section';

const icons = { degree: FiBookOpen, learning: FiCode };

/** Shows placeholder values in a highlighted style so they're easy to spot. */
function Value({ children }) {
  const isPlaceholder = typeof children === 'string' && children.startsWith('[');
  return isPlaceholder ? (
    <span className="rounded bg-amber-500/10 px-1.5 py-0.5 font-mono text-[0.8em] text-amber-700 dark:text-amber-300">
      {children}
    </span>
  ) : (
    children
  );
}

export default function Education() {
  return (
    <Section id="education" index="04" eyebrow="Education" title="Education & learning path">
      <ol className="relative max-w-3xl">
        {/* Timeline line */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-accent/70 via-border to-transparent"
        />

        {education.map((entry, i) => {
          const Icon = icons[entry.type] ?? FiBookOpen;
          return (
            <Reveal as="li" key={entry.id} delay={i * 0.08} className="relative pb-10 pl-14 last:pb-0">
              <span className="absolute top-0 left-0 grid size-[2.3rem] place-items-center rounded-full border border-border bg-surface text-accent-fg shadow-card">
                <Icon aria-hidden="true" className="size-4" />
              </span>

              <article className="rounded-card border border-border bg-surface p-6 shadow-card transition-colors duration-300 hover:border-border-strong">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold">{entry.degree}</h3>
                    <p className="mt-0.5 text-sm text-muted">{entry.field}</p>
                  </div>
                  {entry.period && <span className="font-mono text-xs text-subtle">{entry.period}</span>}
                </div>

                <dl className="mt-5 grid gap-4 border-t border-border pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[0.7rem] tracking-wider text-subtle uppercase">
                      {entry.type === 'degree' ? 'Institution' : 'Where'}
                    </dt>
                    <dd className="mt-1 font-medium text-fg">
                      <Value>{entry.institution}</Value>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] tracking-wider text-subtle uppercase">Status</dt>
                    <dd className="mt-1 font-medium text-fg">
                      <Value>{entry.status}</Value>
                    </dd>
                  </div>
                </dl>

                {entry.description && <p className="mt-5 text-sm leading-relaxed text-muted">{entry.description}</p>}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
