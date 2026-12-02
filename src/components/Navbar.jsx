import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { navLinks, profile } from '../data/site';
import useActiveSection from '../hooks/useActiveSection';
import useLockBodyScroll from '../hooks/useLockBodyScroll';
import ThemeToggle from './ThemeToggle';
import Button from './ui/Button';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);

  useLockBodyScroll(menuOpen);

  // Frosted background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: close on Escape, close when resized to desktop, focus first link.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => event.matches && setMenuOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onChange);
    requestAnimationFrame(() => menuRef.current?.querySelector('a')?.focus());

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'glass border-b border-border' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        {/* Logo */}
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label={`${profile.name} — back to top`}>
          <span className="grid size-9 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-white shadow-glow transition-transform group-hover:-rotate-6">
            {profile.initials}
          </span>
          <span className="font-display text-[1.05rem] font-semibold tracking-tight whitespace-nowrap">
            {profile.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-fg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {profile.showResume && (
            <Button
              href={profile.resume}
              download={profile.resumeFileName}
              variant="secondary"
              size="sm"
              icon={FiDownload}
              className="max-sm:hidden"
            >
              Resume
            </Button>
          )}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-fg lg:hidden"
          >
            {menuOpen ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-16 -z-10 bg-black/40 sm:top-[4.5rem] lg:hidden"
            />
            <motion.div
              key="menu"
              id="mobile-menu"
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-t border-border bg-bg lg:hidden"
            >
              <ul className="container-page flex flex-col gap-1 py-4">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={closeMenu}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive ? 'bg-surface-2 text-fg' : 'text-muted hover:bg-surface-2 hover:text-fg'
                        }`}
                      >
                        {link.label}
                        {isActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-fg" />}
                      </a>
                    </li>
                  );
                })}
                {profile.showResume && (
                  <li className="mt-3 border-t border-border pt-4">
                    <Button
                      href={profile.resume}
                      download={profile.resumeFileName}
                      icon={FiDownload}
                      className="w-full"
                      onClick={closeMenu}
                    >
                      Download Resume
                    </Button>
                  </li>
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
