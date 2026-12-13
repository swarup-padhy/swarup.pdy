import { useId, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { PROFILE } from '../../data/profile';
import { GridSection } from '../layout/GridSection';

export function SignatureBanner() {
  const gradientId = `signature-fade-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  return (
    <GridSection
      ariaLabel={`${PROFILE.wordmark} signature`}
      innerClassName="px-6 md:px-8 pt-14 pb-8 md:pt-20 md:pb-10 flex items-center justify-center overflow-hidden"
    >
      <div
        ref={containerRef}
        className="relative w-full flex items-center justify-center"
      >
        <m.svg
          style={{ y, opacity }}
          viewBox="0 0 832 172"
          className="w-full max-w-[52rem] h-auto text-hairline select-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.35" />
              <stop offset="96%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="416"
            y="92"
            textAnchor="middle"
            dominantBaseline="central"
            fill={`url(#${gradientId})`}
            fontFamily="var(--ds-font-display)"
            fontWeight="700"
            fontSize="168"
            letterSpacing="-4"
          >
            {PROFILE.wordmark}
          </text>
        </m.svg>
      </div>
    </GridSection>
  );
}
