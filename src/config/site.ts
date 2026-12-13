/**
 * Single source of truth for canonical site metadata and launch mode.
 * Set `underDevelopment` to `false` when ready to publish the full portfolio.
 * Update `url` when moving from Vercel preview domain to your custom domain.
 */
export const SITE_CONFIG = {
  underDevelopment: true as boolean,
  url: 'https://swaruppadhy.vercel.app',
  title: 'Swarup Padhy — QA Engineer',
  description:
    'Swarup Padhy — QA Engineer focused on software quality, API testing, AI agent validation, and Playwright automation.',
} as const;
