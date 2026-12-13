import { useEffect, useState } from 'react';
import { m } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { useLiveClock } from '../../hooks/useLiveClock';
import { EASE_PRECISION, SPRING_CRISP } from '../../utils/motion';
import { GridSection } from '../layout/GridSection';

export function ProfileHero() {
  const istTime = useLiveClock(PROFILE.timezone, PROFILE.timezoneLabel);
  const [revealed, setRevealed] = useState(false);

  // Warm the portrait in browser cache during idle time so initial LCP/paint stays unblocked
  useEffect(() => {
    const preload = () => {
      const img = new Image();
      img.src = PROFILE.avatar;
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === 'function') {
      const id = idleWindow.requestIdleCallback(preload, { timeout: 2000 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(preload, 800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <GridSection
      ariaLabel="Engineer profile"
      innerClassName="grid grid-cols-1 md:grid-cols-[var(--axis-col)_1fr]"
    >
      {/* Left Blueprint Monogram / Viewfinder Cell */}
      <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-hairline-soft flex items-center justify-between md:justify-center relative bg-canvas">
        <m.button
          type="button"
          aria-label={
            revealed
              ? `Hide ${PROFILE.name} portrait`
              : `Reveal ${PROFILE.name} portrait`
          }
          aria-pressed={revealed}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setRevealed(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setRevealed(false);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) {
              setRevealed(true);
            }
          }}
          onBlur={() => setRevealed(false)}
          onClick={() => setRevealed((prev) => !prev)}
          initial={false}
          animate={revealed ? 'hover' : 'rest'}
          className="w-24 h-24 md:w-28 md:h-28 border border-ink-primary bg-canvas flex items-center justify-center relative select-none cursor-pointer focus-visible:outline-offset-4"
        >
          {/* Inner clipped viewport for SP monogram + headshot reveal */}
          <span className="absolute inset-0 overflow-hidden flex items-center justify-center">
            <m.span
              variants={{
                rest: { opacity: 1, scale: 1 },
                hover: { opacity: 0, scale: 0.92 },
              }}
              transition={{ duration: 0.2, ease: EASE_PRECISION }}
              className="type-monogram text-ink-primary"
            >
              {PROFILE.monogram}
            </m.span>

            <m.img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              draggable={false}
              variants={{
                rest: { opacity: 0, scale: 1.08 },
                hover: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.28, ease: EASE_PRECISION }}
              className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-[1.06] opacity-0 pointer-events-none"
            />
          </span>

          {/* Mechanical Viewfinder Corner Brackets */}
          <m.span
            variants={{
              rest: { x: 0, y: 0 },
              hover: { x: -2.5, y: -2.5 },
            }}
            transition={SPRING_CRISP}
            className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-t border-l border-ink-primary pointer-events-none"
            aria-hidden="true"
          />
          <m.span
            variants={{
              rest: { x: 0, y: 0 },
              hover: { x: 2.5, y: 2.5 },
            }}
            transition={SPRING_CRISP}
            className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 border-b border-r border-ink-primary pointer-events-none"
            aria-hidden="true"
          />
        </m.button>

        <span className="type-mono-sm text-ink-subtle md:absolute md:bottom-2 md:right-2.5 tabular-nums">
          112×112
        </span>
      </div>

      {/* Right Identity Details — rendered visible immediately for optimal LCP */}
      <div className="p-6 md:p-8 flex flex-col justify-center gap-3">
        <div className="flex flex-wrap items-center justify-end gap-3">
          <time
            suppressHydrationWarning
            className="type-mono-sm text-ink-subtle tabular-nums"
          >
            {istTime}
          </time>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="type-hero text-ink-primary">{PROFILE.name}</h1>
          <p className="type-lead text-ink-muted max-w-[var(--measure)]">
            {PROFILE.bio}
          </p>
        </div>
      </div>
    </GridSection>
  );
}
