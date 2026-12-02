import { projects } from '../data/projects';
import { education, isFilled, isLink, profile, socials } from '../data/site';

/**
 * Development helper: lists personal details that still need replacing.
 * Runs only in `npm run dev` and prints to the browser console.
 */
export function reportMissingInfo() {
  const missing = [];

  if (!isFilled(profile.email)) missing.push('profile.email  →  src/data/site.js');
  if (profile.image.includes('placeholder')) missing.push('profile photo  →  public/images/ + src/data/site.js');
  if (!isLink(socials.github)) missing.push('GitHub URL  →  src/data/site.js');
  if (!isLink(socials.linkedin)) missing.push('LinkedIn URL  →  src/data/site.js');

  education.forEach((entry) => {
    if (!isFilled(entry.institution)) missing.push(`${entry.degree} institution  →  src/data/site.js`);
    if (!isFilled(entry.status)) missing.push(`${entry.degree} status  →  src/data/site.js`);
  });

  projects.forEach((project) => {
    if (!isLink(project.github)) missing.push(`${project.title} GitHub link  →  src/data/projects.js`);
    if (!isLink(project.demo)) missing.push(`${project.title} live demo link  →  src/data/projects.js`);
    if (!project.tech.length) missing.push(`${project.title} technologies  →  src/data/projects.js`);
    if (project.image.endsWith('.svg')) missing.push(`${project.title} screenshot  →  public/images/projects/`);
  });

  const emailReady =
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (!emailReady) missing.push('EmailJS keys  →  .env (copy from .env.example)');

  if (missing.length) {
    console.groupCollapsed(
      `%c[Portfolio] ${missing.length} placeholder item(s) still to replace`,
      'color:#a78bfa;font-weight:600',
    );
    missing.forEach((item) => console.info(`• ${item}`));
    console.groupEnd();
  }
}
