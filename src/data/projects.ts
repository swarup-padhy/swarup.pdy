import type { HttpsUrl } from './profile';

export type ProjectCategory = 'qa' | 'e2e' | 'api';
export type ProjectFilterId = 'all' | ProjectCategory;
export type SafeHref = HttpsUrl | `#${string}` | `/${string}`;

export interface ProjectFilter {
  id: ProjectFilterId;
  label: string;
}

export interface TextSegment {
  text: string;
  strong?: boolean;
}

export interface ProjectLink {
  label: string;
  href: SafeHref;
  external?: boolean;
  emphasis?: 'primary' | 'muted';
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  environment: string;
  deliverableTitle: string;
  deliverableMeta: string[];
  highlights: TextSegment[][];
  stack: string[];
  links: ProjectLink[];
  defaultExpanded?: boolean;
}

export const PROJECT_FILTERS: ProjectFilter[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'qa', label: 'AI & Manual QA' },
  { id: 'e2e', label: 'Playwright & E2E' },
  { id: 'api', label: 'API Testing' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    category: 'qa',
    title: 'Workflow Automation Platform (FlxFlow)',
    environment: 'QA Engineering · Production',
    deliverableTitle: 'API, Webhook & AI Agent Validation',
    deliverableMeta: ['Manual & API QA', '30+ Workflow Triggers', 'MongoDB Logs'],
    highlights: [
      [
        { text: 'Validated ' },
        { text: 'REST API', strong: true },
        { text: ' execution endpoints and payload schemas across 30+ trigger combinations in ' },
        { text: 'Postman', strong: true },
        { text: '.' },
      ],
      [
        { text: 'Executed structured ' },
        { text: 'AI Agent Testing', strong: true },
        {
          text: ' scenarios covering prompt-injection boundaries, malformed tool responses, and timeout fallbacks.',
        },
      ],
      [
        { text: 'Investigated asynchronous state drift in ' },
        { text: 'MongoDB', strong: true },
        { text: ' execution logs during high-frequency webhook retries.' },
      ],
    ],
    stack: [
      'Postman',
      'MongoDB',
      'REST API',
      'Manual Testing',
      'API Testing',
      'AI Agent Testing',
    ],
    links: [
      { label: 'Read Case Study', href: '#projects', emphasis: 'primary' },
      { label: 'View Test Documentation', href: '#projects', emphasis: 'muted' },
    ],
    defaultExpanded: true,
  },
  {
    id: 'project-02',
    category: 'e2e',
    title: 'E-Commerce Checkout & Auth E2E Suite',
    environment: 'Test Automation · CI/CD',
    deliverableTitle: 'Playwright Page Object Regression Harness',
    deliverableMeta: ['Playwright & TypeScript', '45+ User Journeys', 'GitHub Actions'],
    highlights: [
      [
        { text: 'Built modular Page Object Models in ' },
        { text: 'Playwright', strong: true },
        { text: ' and ' },
        { text: 'TypeScript', strong: true },
        { text: ' covering 45+ critical checkout journeys.' },
      ],
      [
        {
          text: 'Eliminated intermittent payment-redirect race conditions using deterministic ',
        },
        { text: 'network interception', strong: true },
        { text: '.' },
      ],
    ],
    stack: ['Playwright', 'TypeScript', 'Automation Testing', 'GitHub Actions'],
    links: [
      {
        label: 'GitHub Repository',
        // TODO: Point to the specific repository URL when published
        href: 'https://github.com/swarup-padhy',
        external: true,
        emphasis: 'primary',
      },
    ],
  },
  {
    id: 'project-03',
    category: 'api',
    title: 'Payment Ledger & Webhook Verification',
    environment: 'API & Contract QA',
    deliverableTitle: 'Ledger Balance & Idempotency Test Suite',
    deliverableMeta: ['REST API Contracts', 'Rate Limiting', 'MongoDB Integrity'],
    highlights: [
      [
        { text: 'Designed negative boundary and malformed-payload matrices for ' },
        { text: 'REST API', strong: true },
        { text: ' status codes and error contracts.' },
      ],
      [
        { text: 'Verified duplicate-webhook idempotency against ' },
        { text: 'MongoDB', strong: true },
        { text: ' transaction records to prevent double-crediting.' },
      ],
    ],
    stack: ['API Testing', 'Postman', 'MongoDB', 'REST API', 'TypeScript'],
    links: [
      {
        label: 'GitHub Repository',
        // TODO: Point to the specific repository URL when published
        href: 'https://github.com/swarup-padhy',
        external: true,
        emphasis: 'primary',
      },
      { label: 'Read Case Study', href: '#projects', emphasis: 'muted' },
    ],
  },
];
