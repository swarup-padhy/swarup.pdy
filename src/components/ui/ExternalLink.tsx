import { m } from 'motion/react';
import { EASE_PRECISION } from '../../utils/motion';
import { ArrowOutwardIcon } from './Icons';

interface ExternalLinkProps {
  label: string;
  href: string;
  external?: boolean;
  emphasis?: 'primary' | 'muted';
}

export function ExternalLink({
  label,
  href,
  external = false,
  emphasis = 'primary',
}: ExternalLinkProps) {
  const colorClasses =
    emphasis === 'primary'
      ? 'text-ink-primary'
      : 'text-ink-muted hover:text-ink-primary';

  return (
    <m.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      initial="rest"
      whileHover="hover"
      className={`inline-flex items-center gap-1.5 type-label ${colorClasses} hover:underline underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-standard`}
    >
      <span>{label}</span>
      <m.span
        variants={{
          rest: { x: 0, y: 0 },
          hover: { x: 2, y: -2 },
        }}
        transition={{ duration: 0.16, ease: EASE_PRECISION }}
        className="inline-flex items-center justify-center"
      >
        <ArrowOutwardIcon size={16} />
      </m.span>
    </m.a>
  );
}
