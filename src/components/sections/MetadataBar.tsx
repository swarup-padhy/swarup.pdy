import { AnimatePresence, m } from 'motion/react';
import { getProfileEmail, PROFILE } from '../../data/profile';
import { useClipboard } from '../../hooks/useClipboard';
import { EASE_PRECISION } from '../../utils/motion';
import { GridSection } from '../layout/GridSection';
import { Button } from '../ui/Button';
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  MailIcon,
  MapPinIcon,
  TerminalIcon,
} from '../ui/Icons';

export function MetadataBar() {
  const { copied, copy } = useClipboard(1500);
  const email = getProfileEmail();

  return (
    <GridSection
      ariaLabel="Engineer metadata and links"
      innerClassName="grid grid-cols-1 md:grid-cols-2"
    >
      {/* Left Column: Professional Information */}
      <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-hairline-soft flex flex-col justify-center gap-3">
        <div className="flex items-center gap-3">
          <TerminalIcon size={16} className="text-ink-muted shrink-0" />
          <span className="type-mono-md text-ink-secondary">{PROFILE.role}</span>
        </div>

        <div className="flex items-center gap-3">
          <MapPinIcon size={16} className="text-ink-muted shrink-0" />
          <span className="type-mono-md text-ink-muted">{PROFILE.location}</span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <MailIcon size={16} className="text-ink-muted shrink-0" />
            <a
              href={`mailto:${email}`}
              className="type-mono-md text-ink-secondary hover:text-ink-primary transition-colors duration-[var(--duration-fast)] truncate"
            >
              {email}
            </a>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className={`-my-1.5 ${copied ? 'text-ink-primary' : ''}`.trim()}
            onClick={() => copy(email)}
            aria-label={copied ? 'Email copied' : 'Copy email address'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={copied ? 'check' : 'copy'}
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.65 }}
                transition={{ duration: 0.14, ease: EASE_PRECISION }}
                className="inline-flex items-center justify-center"
              >
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              </m.span>
            </AnimatePresence>
          </Button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </div>
      </div>

      {/* Right Column: Primary Skills & Actions */}
      <div className="p-6 md:p-8 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="type-micro text-ink-muted uppercase tracking-wider">
            PRIMARY SKILLS
          </span>
          <p className="type-mono-md text-ink-secondary">
            {PROFILE.primarySkills.join(' · ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <m.div
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.12, ease: EASE_PRECISION }}
          >
            <Button
              variant="primary"
              href={PROFILE.resume.href}
              download={PROFILE.resume.downloadFileName}
              className="gap-2"
            >
              <DownloadIcon size={16} />
              <span>{PROFILE.resume.label}</span>
            </Button>
          </m.div>

          <m.div
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.12, ease: EASE_PRECISION }}
          >
            <Button
              variant="icon"
              size="md"
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
            </Button>
          </m.div>
        </div>
      </div>
    </GridSection>
  );
}
