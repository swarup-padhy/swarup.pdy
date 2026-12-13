import { AnimatePresence, m } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { EASE_PRECISION } from '../../utils/motion';
import { smoothScrollToId } from '../../utils/smoothScroll';
import { Button } from '../ui/Button';
import { MoonIcon, PixelMonogram, SunIcon } from '../ui/Icons';
import { GridSection } from './GridSection';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isProjectsActive: boolean;
}

export function Header({
  isDark,
  onToggleTheme,
  isProjectsActive,
}: HeaderProps) {
  const projectsTextClass = isProjectsActive
    ? 'text-ink-primary'
    : 'text-ink-muted hover:text-ink-primary';

  return (
    <GridSection
      as="header"
      className="sticky top-0 z-20 transition-colors duration-[var(--duration-fast)]"
      innerClassName="px-6 md:px-8 h-14 flex items-center justify-between gap-4"
    >
      <m.a
        href="#top"
        aria-label={`${PROFILE.name} home`}
        onClick={(event) => {
          event.preventDefault();
          smoothScrollToId('top');
        }}
        whileHover={{ opacity: 0.8 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.14, ease: EASE_PRECISION }}
        className="inline-flex items-center text-ink-primary"
      >
        <PixelMonogram />
      </m.a>

      <div className="flex items-center gap-4 md:gap-5">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 md:gap-6"
        >
          <a
            href="#projects"
            aria-current={isProjectsActive ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              smoothScrollToId('projects');
            }}
            className={`relative type-label py-1 transition-colors duration-[var(--duration-fast)] ease-standard ${projectsTextClass}`}
          >
            Projects
            <AnimatePresence>
              {isProjectsActive && (
                <m.span
                  key="projects-active-bar"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  exit={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_PRECISION }}
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-ink-primary origin-center"
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>
          </a>
          <a
            href="#"
            aria-disabled="true"
            title="Case studies coming soon"
            onClick={(event) => event.preventDefault()}
            className="type-label py-1 text-ink-muted hover:text-ink-primary transition-colors duration-[var(--duration-fast)] ease-standard"
          >
            Case Study
          </a>
        </nav>

        <span className="h-4 w-px bg-hairline-soft" aria-hidden="true" />

        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={isDark ? 'sun' : 'moon'}
              initial={{ opacity: 0, rotate: -35, scale: 0.78 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 35, scale: 0.78 }}
              transition={{ duration: 0.18, ease: EASE_PRECISION }}
              className="inline-flex items-center justify-center"
            >
              {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </m.span>
          </AnimatePresence>
        </Button>
      </div>
    </GridSection>
  );
}
