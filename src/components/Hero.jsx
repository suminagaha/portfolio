import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import { profile } from '../data/site';
import Button from './ui/Button';
import SocialLinks from './ui/SocialLinks';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function CodeCard() {
  return (
    <div className="glass w-[17.5rem] rounded-2xl border border-border p-4 font-mono text-[0.72rem] leading-relaxed shadow-card sm:w-[19rem] sm:text-xs">
      <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-subtle">developer.js</span>
      </div>
      <pre className="overflow-hidden whitespace-pre text-muted">
        <code>
          <span className="text-accent-fg">const</span> developer = {'{'}
          {'\n'}  name: <span className="text-emerald-600 dark:text-emerald-400">&quot;Sumina Gaha&quot;</span>,
          {'\n'}  stack: [<span className="text-emerald-600 dark:text-emerald-400">&quot;M&quot;</span>, <span className="text-emerald-600 dark:text-emerald-400">&quot;E&quot;</span>, <span className="text-emerald-600 dark:text-emerald-400">&quot;R&quot;</span>, <span className="text-emerald-600 dark:text-emerald-400">&quot;N&quot;</span>],
          {'\n'}  learning: <span className="text-accent-2">true</span>,
          {'\n'}  openTo: <span className="text-emerald-600 dark:text-emerald-400">&quot;internships&quot;</span>,
          {'\n'}{'}'};
        </code>
      </pre>
    </div>
  );
}

function ProfileImage() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[1.75rem] border border-border bg-surface-2">
      {failed ? (
        <div className="grid h-full place-items-center font-display text-6xl font-bold text-subtle" aria-hidden="true">
          {profile.initials}
        </div>
      ) : (
        <img
          src={profile.image}
          alt={`Portrait of ${profile.name}`}
          width="640"
          height="640"
          fetchPriority="high"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : 'hidden';

  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-3xl animate-drift sm:left-[62%]" />
        <div className="absolute top-60 -left-24 h-72 w-72 rounded-full bg-accent-2/10 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Text column */}
        <motion.div variants={container} initial={initial} animate="show" className="order-2 lg:order-1">
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted"
          >
            <span className="size-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden="true" />
            {profile.availability}
          </motion.p>

          <motion.p variants={item} className="font-mono text-sm text-accent-fg">
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 text-[2.6rem] leading-[1.05] font-bold sm:text-6xl lg:text-[4.1rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.p variants={item} className="mt-4 font-display text-xl font-medium text-muted sm:text-2xl">
            <span className="text-gradient">{profile.title}</span>
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects" size="lg" icon={FiArrowRight} iconPosition="right">
              View My Projects
            </Button>
            {profile.showResume && (
              <Button href={profile.resume} download={profile.resumeFileName} variant="secondary" size="lg" icon={FiDownload}>
                Download Resume
              </Button>
            )}
            <Button href="#contact" variant="ghost" size="lg" icon={FiMail}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
            <SocialLinks />
            <span aria-hidden="true" className="hidden h-6 w-px bg-border sm:block" />
            <p className="flex items-center gap-1.5 text-sm text-subtle">
              <FiMapPin aria-hidden="true" className="size-4" />
              Based in {profile.location}
            </p>
          </motion.div>
        </motion.div>

        {/* Visual column */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto w-full max-w-[16rem] sm:max-w-sm lg:order-2 lg:max-w-none"
        >
          <div className="relative pb-14 lg:pb-0">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.1rem] bg-gradient-to-br from-accent/40 via-transparent to-accent-2/30 opacity-70 blur-xl" />
            <div className="relative rounded-[2rem] border border-border bg-surface p-2.5 shadow-card">
              <ProfileImage />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:-bottom-10 lg:-left-16 lg:translate-x-0">
              <CodeCard />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}