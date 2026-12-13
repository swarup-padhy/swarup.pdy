export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  summary: string;
}

export const EXPERIENCE_SPAN = '2019 — 2026';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kinetix-cloud',
    period: '2024 — PRESENT',
    role: 'Staff QA Engineer',
    company: 'Kinetix Cloud',
    summary:
      'Led quality architecture across 6 product squads; cut E2E CI runtime by 54% via sharded Playwright workers and contract mocking.',
  },
  {
    id: 'veloce-pay',
    period: '2021 — 2024',
    role: 'Senior SDET',
    company: 'Veloce Pay',
    summary:
      'Built automated payment-ledger reconciliation tests and k6 load suites validating 99.99% settlement accuracy.',
  },
  {
    id: 'northstar-labs',
    period: '2019 — 2021',
    role: 'QA Automation Engineer',
    company: 'Northstar Labs',
    summary:
      'Migrated legacy manual regression checklists into containerized Cypress and REST API verification pipelines.',
  },
];
