import type { ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { EASE_PRECISION } from '../../utils/motion';

interface SectionHeaderProps {
  title: string;
  count?: number;
  actions?: ReactNode;
  stackOnMobile?: boolean;
}

export function SectionHeader({
  title,
  count,
  actions,
  stackOnMobile = false,
}: SectionHeaderProps) {
  const layoutClass = stackOnMobile
    ? 'flex-col sm:flex-row sm:items-center gap-4'
    : 'flex-row items-center gap-4';

  return (
    <div
      className={`px-6 md:px-8 py-6 border-b border-hairline-soft flex ${layoutClass} justify-between`}
    >
      <div className="flex items-center gap-3">
        <h2 className="type-section text-ink-primary">{title}</h2>
        {typeof count === 'number' && (
          <span
            role="status"
            aria-live="polite"
            className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full border border-hairline text-ink-muted font-mono type-micro tabular-nums overflow-hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={count}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_PRECISION }}
              >
                {count}
              </m.span>
            </AnimatePresence>
          </span>
        )}
      </div>
      {actions}
    </div>
  );
}
