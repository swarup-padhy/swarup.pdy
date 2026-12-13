import { animate } from 'motion/react';
import { EASE_PRECISION } from './motion';

let activeScroll: ReturnType<typeof animate> | null = null;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function smoothScrollTo(targetY: number): void {
  if (typeof window === 'undefined') return;

  activeScroll?.stop();
  const clampedTarget = Math.max(
    0,
    Math.min(
      targetY,
      document.documentElement.scrollHeight - window.innerHeight,
    ),
  );

  if (prefersReducedMotion()) {
    window.scrollTo({ top: clampedTarget, behavior: 'instant' });
    return;
  }

  const startY = window.scrollY;
  const distance = Math.abs(clampedTarget - startY);
  if (distance < 2) return;

  const duration = Math.min(0.75, Math.max(0.35, distance / 2400));

  const stopOnUserInput = () => {
    activeScroll?.stop();
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener('wheel', stopOnUserInput);
    window.removeEventListener('touchstart', stopOnUserInput);
    window.removeEventListener('keydown', stopOnUserInput);
  };

  window.addEventListener('wheel', stopOnUserInput, { passive: true });
  window.addEventListener('touchstart', stopOnUserInput, { passive: true });
  window.addEventListener('keydown', stopOnUserInput, { passive: true });

  activeScroll = animate(startY, clampedTarget, {
    duration,
    ease: EASE_PRECISION,
    onUpdate: (latest) => {
      window.scrollTo({ top: latest, behavior: 'instant' });
    },
    onComplete: cleanup,
    onStop: cleanup,
  });
}

export function smoothScrollToId(elementId: string, offsetPx = 56): void {
  if (elementId === 'top') {
    smoothScrollTo(0);
    return;
  }

  const element = document.getElementById(elementId);
  if (!element) return;

  const rect = element.getBoundingClientRect();
  smoothScrollTo(window.scrollY + rect.top - offsetPx);
}
