export type HttpsUrl = `https://${string}`;

export interface ProfileData {
  name: string;
  monogram: string;
  avatar: string;
  wordmark: string;
  role: string;
  bio: string;
  location: string;
  timezone: string;
  timezoneLabel: string;
  /** Stored as [localPart, domain] to deter basic static email harvesters */
  emailParts: readonly [string, string];
  primarySkills: string[];
  resume: {
    label: string;
    href: string;
    downloadFileName: string;
  };
  socials: {
    github: HttpsUrl;
  };
}

export const PROFILE: ProfileData = {
  name: 'Swarup Padhy',
  monogram: 'SP',
  avatar: '/images/headshot.webp',
  wordmark: 'SWARUP',
  role: 'QA Engineer',
  bio: 'Focused on software quality, API testing & automation.',
  location: 'Noida, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  emailParts: ['swarup.pdy', 'gmail.com'],
  primarySkills: [
    'Playwright',
    'TypeScript',
    'AI Agent Testing',
    'API Testing',
    'Automation Testing',
  ],
  resume: {
    label: 'Download Resume',
    // TODO: Replace public/resume/Swarup_Padhy_Resume.pdf with your final resume
    href: '/resume/Swarup_Padhy_Resume.pdf',
    downloadFileName: 'Swarup_Padhy_Resume.pdf',
  },
  socials: {
    github: 'https://github.com/swarup-padhy',
  },
};

export function getProfileEmail(): string {
  const [user, domain] = PROFILE.emailParts;
  return `${user}@${domain}`;
}
