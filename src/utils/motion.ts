/* Shared motion tokens calibrated to the monochrome blueprint design system */

export const EASE_PRECISION = [0.2, 0, 0, 1] as const;
export const EASE_ENTER = [0, 0, 0.2, 1] as const;

export const SPRING_CRISP = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 36,
  mass: 0.8,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;
