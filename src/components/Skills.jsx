import { skillCategories } from '../data/skills';
import Reveal from './ui/Reveal';
import Section from './ui/Section';

function SkillChip({ skill }) {
  const Icon = skill.icon;
  return (
    <li
      className="group/chip flex items-center gap-2.5 rounded-xl border border-border bg-surface-2/60 px-3 py-2.5 text-sm font-medium text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-2"
      title={skill.focus ? `${skill.name} — current learning focus` : skill.name}
    >
      <Icon
        aria-hidden="true"
        className="size-[1.15rem] shrink-0 grayscale-[35%] transition-all group-hover/chip:grayscale-0"
        style={{ color: skill.color }}
      />
      <span>{skill.name}</span>
      {skill.focus && (
        <>
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent-fg" />
          <span className="sr-only">(current learning focus)</span>
        </>
      )}
    </li>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="Technologies I work with"
      intro="Tools and languages I've used in academic and personal projects — some I'm comfortable with, and some I'm actively learning."
    >
      <Reveal className="-mt-4 mb-8 flex items-center gap-2 text-sm text-subtle">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-fg" />
        Current learning focus (MERN stack)
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((category, i) => (
          <Reveal
            key={category.id}
            delay={(i % 3) * 0.07}
            className={i < 2 ? 'lg:col-span-3' : i === skillCategories.length - 1 ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-2'}
          >
            <article className="h-full rounded-card border border-border bg-surface p-6 shadow-card transition-colors duration-300 hover:border-border-strong">
              <header className="mb-5 flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{category.title}</h3>
                <span className="font-mono text-xs text-subtle">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </header>
              <p className="-mt-3 mb-5 text-sm text-muted">{category.description}</p>
              <ul className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <SkillChip key={skill.name} skill={skill} />
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
