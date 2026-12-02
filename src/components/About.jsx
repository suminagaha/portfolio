import { FiBookOpen, FiBriefcase, FiCode, FiTarget } from 'react-icons/fi';
import { profile } from '../data/site';
import Reveal from './ui/Reveal';
import Section from './ui/Section';

const infoCards = [
  { label: 'Education', value: 'BSc CSIT', icon: FiBookOpen },
  { label: 'Current Focus', value: 'MERN Stack', icon: FiCode },
  { label: 'Career Interest', value: 'Full-Stack Development', icon: FiTarget },
  { label: 'Availability', value: 'Internship / Entry-Level Opportunities', icon: FiBriefcase },
];

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="A developer in the making, learning by building.">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={i === 0 ? 'text-fg' : undefined}>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <ul className="grid content-start gap-4 sm:grid-cols-2">
          {infoCards.map(({ label, value, icon: Icon }, i) => (
            <Reveal as="li" key={label} delay={i * 0.07}>
              <div className="group h-full rounded-card border border-border bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <span className="mb-4 grid size-10 place-items-center rounded-xl bg-accent/10 text-accent-fg transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon aria-hidden="true" className="size-[1.15rem]" />
                </span>
                <p className="font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{label}</p>
                <p className="mt-1 font-display text-[1.05rem] leading-snug font-semibold text-fg">{value}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
