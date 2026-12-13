import { m } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { EASE_PRECISION } from '../../utils/motion';
import { smoothScrollToId } from '../../utils/smoothScroll';
import { Button } from '../ui/Button';
import { ArrowUpIcon } from '../ui/Icons';
import { GridSection } from './GridSection';

export function Footer() {
  return (
    <GridSection
      as="footer"
      bordered={false}
      innerClassName="px-6 md:px-8 py-5 flex items-center justify-between gap-4"
    >
      <span className="type-mono-sm text-ink-secondary">{PROFILE.name}</span>
      <div className="flex items-center gap-4">
        <span className="type-mono-sm text-ink-muted">{PROFILE.role}</span>
        <span className="h-4 w-px bg-hairline-soft" aria-hidden="true" />
        <Button
          href="#top"
          variant="ghost"
          size="sm"
          aria-label="Back to top"
          onClick={(event) => {
            event.preventDefault();
            smoothScrollToId('top');
          }}
        >
          <m.span
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.16, ease: EASE_PRECISION }}
            className="inline-flex items-center justify-center"
          >
            <ArrowUpIcon size={18} />
          </m.span>
        </Button>
      </div>
    </GridSection>
  );
}
