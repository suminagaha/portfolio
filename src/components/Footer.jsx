import { FiArrowUp } from 'react-icons/fi';
import { navLinks, profile } from '../data/site';
import SocialLinks from './ui/SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_auto] md:gap-12">
        <div>
          <a href="#home" className="inline-flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-white">
              {profile.initials}
            </span>
            <span className="font-display text-lg font-semibold">{profile.name}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{profile.tagline}</p>
          <SocialLinks size="sm" className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Navigate</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-muted transition-colors hover:text-accent-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:text-right">
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-accent/60 hover:text-accent-fg"
          >
            Back to top
            <FiArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Vite &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
