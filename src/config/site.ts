/**
 * Single source of truth for canonical site metadata and launch mode.
 *
 * Control from Vercel Dashboard → Project Settings → Environment Variables:
 *   VITE_UNDER_DEVELOPMENT=true   → shows the minimal "Under Development" screen
 *   VITE_UNDER_DEVELOPMENT=false  → publishes the full portfolio
 *
 * Defaults safely to `true` when unset so unfinished work never leaks live.
 */
function parseUnderDevelopment(raw: string | undefined): boolean {
  if (raw === undefined) return true;
  return raw.trim().toLowerCase() !== 'false';
}

export const SITE_CONFIG = {
  underDevelopment: parseUnderDevelopment(
    import.meta.env.VITE_UNDER_DEVELOPMENT,
  ),
  url: import.meta.env.VITE_SITE_URL?.trim() || 'https://swaruppadhy.vercel.app',
  title: 'Swarup Padhy — QA Engineer',
  description:
    'Swarup Padhy — QA Engineer focused on software quality, API testing, AI agent validation, and Playwright automation.',
} as const;
