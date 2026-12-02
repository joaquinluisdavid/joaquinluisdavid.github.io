import type { Credential, KeyFact, Profile } from '../types/content';

export const profile: Profile = {
  name: 'Joaquin Luis David',
  role: 'Frontend Developer',
  intro:
    'I build product interfaces—and the APIs, data workflows, and tests that make them work.',
  email: 'joaquinluismdavid@gmail.com',
  github: 'https://github.com/joaquinluisdavid',
  linkedin: 'https://www.linkedin.com/in/joaquin-luis-david-87b34319b/',
  facebook: 'https://www.facebook.com/jlmdavid',
  location: 'Pampanga, Philippines',
  timeZone: 'Asia/Manila',
  timeZoneLabel: 'UTC+8',
  availability: 'Open to frontend opportunities',
  portrait: {
    name: 'portrait',
    widths: [480, 960],
    width: 960,
    height: 968,
    alt: 'Portrait of Joaquin Luis M. David',
  },
};

export const keyFacts: KeyFact[] = [
  { value: '4+ yrs', label: 'Frontend developer experience' },
  { value: '2022', label: 'Professional career started' },
  { value: '5', label: 'Third-party platforms maintained: GitHub, GitLab, Bitbucket, OpenAI, Copilot' },
  { value: '4', label: 'Testing frameworks: Jest, Mocha, Cypress, Playwright' },
];

export const aboutParagraphs: string[] = [
  'I’m a frontend developer who learns by getting close to the problem. If I do not know the answer, I do not pretend otherwise: I investigate, ask questions when needed, and keep working until I understand it and can help move the work forward.',
  'I’m particularly interested in building websites, maintaining web applications, debugging issues, keeping tests useful, and collaborating with teammates to get reliable work shipped. I’m a quick learner, and I value perseverance when a problem takes longer than expected.',
  'AI tools are also part of my development workflow. I use them to explore solutions, improve productivity, and move through routine work faster, while reviewing and validating the result myself. This helps me work more effectively without giving up ownership of the decisions or final result. I try to bring that same combination of curiosity, persistence, and ownership to every team I join.',
];

export const cvFileName = 'joaquin-luis-david-cv.pdf';

export const credentials: Credential[] = [
  {
    label: 'Education',
    value: 'BS Information Technology, Web Development',
    detail: 'Holy Angel University · 2018–2022',
  },
  {
    label: 'Recognition',
    value: 'Employee of the Quarter',
    detail: 'Toro Cloud Philippines · 2025',
    url: 'https://mailchi.mp/torocloud.com/the-road-to-low-code-martinis-latest-release-8336518?e=e6bdb7c926',
    linkLabel: 'Read announcement',
  },
  {
    label: 'Certification',
    value: 'Foundations of AI for Software Development',
    detail: 'GitKraken · AI Certified',
    url: 'https://learn.gitkraken.com/certificates/t2hhcdz73b',
    linkLabel: 'Verify certificate',
  },
];
