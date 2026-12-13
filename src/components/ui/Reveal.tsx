import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { EASE_PRECISION, VIEWPORT_ONCE } from '../../utils/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 10,
  className = '',
}: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.34, delay, ease: EASE_PRECISION }}
      className={className}
    >
      {children}
    </m.div>
  );
}
