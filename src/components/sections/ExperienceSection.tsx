import { m } from 'motion/react';
import { EXPERIENCE, EXPERIENCE_SPAN } from '../../data/experience';
import { EASE_PRECISION, VIEWPORT_ONCE } from '../../utils/motion';
import { GridSection } from '../layout/GridSection';
import { SectionHeader } from '../ui/SectionHeader';

export function ExperienceSection() {
  return (
    <GridSection
      id="experience"
      ariaLabel="Engineering experience"
      className="scroll-mt-14"
    >
      <SectionHeader
        title="Experience Log"
        actions={
          <span className="type-mono-sm text-ink-muted tabular-nums">
            {EXPERIENCE_SPAN}
          </span>
        }
      />

      <div className="divide-y divide-hairline-soft">
        {EXPERIENCE.map((item, index) => (
          <m.article
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.3,
              delay: index * 0.06,
              ease: EASE_PRECISION,
            }}
            className="px-6 md:px-8 py-6 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-8 hover:bg-surface/60 transition-colors duration-[var(--duration-fast)] ease-standard"
          >
            <span className="type-mono-sm text-ink-muted tabular-nums">
              {item.period}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="type-subtitle text-ink-primary">
                {item.role} · {item.company}
              </h3>
              <p className="type-body text-ink-muted max-w-[var(--measure)]">
                {item.summary}
              </p>
            </div>
          </m.article>
        ))}
      </div>
    </GridSection>
  );
}
