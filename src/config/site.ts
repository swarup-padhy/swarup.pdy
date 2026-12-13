/**
 * Single source of truth for canonical site metadata.
 * Update SITE_URL when moving from Vercel preview domain to your custom domain.
 */
export const SITE_CONFIG = {
  url: 'https://swaruppadhy.vercel.app',
  title: 'Swarup Padhy — QA Engineer',
  description:
    'Swarup Padhy — QA Engineer focused on software quality, API testing, AI agent validation, and Playwright automation.',
} as const;
