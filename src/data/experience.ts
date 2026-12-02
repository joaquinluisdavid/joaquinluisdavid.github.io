import type { CaseStudy, ChangelogEntry, EmployerProduct, Role } from '../types/content';

const employer = 'Lonti (formerly Toro Cloud Philippines)';

export const roles: Role[] = [
  {
    period: 'Jun 2026 – Dec 5, 2026',
    title: 'Frontend Developer',
    company: employer,
    location: 'Clark, Pampanga, Philippines',
    summary:
      'Developing and maintaining web application features, integrations, shared TypeScript packages, and automated tests across complex product workflows.',
    scope: [
      'Web application features',
      'Shared TypeScript packages',
      'Source-control integration maintenance and AI chat integrations',
      'Authorization, synchronization, and concurrency issues',
      'Unit, UI, and end-to-end tests',
    ],
  },
  {
    period: 'Jul 2022 – Jun 2026',
    title: 'Associate Frontend Developer',
    company: employer,
    location: 'Clark, Pampanga, Philippines',
    summary:
      'Started on the SaaS Development Team building applications, reusable components, and templates, then moved to the Frontend Development Team in 2023 to work on frontend development, API integration, testing, and maintenance.',
    scope: [
      'Applications and templates for customers',
      'Responsive UI and REST API integration',
      'Backend controllers, services, and middleware',
      'Testing, debugging, and maintenance',
    ],
  },
];

export const bellini: EmployerProduct = {
  name: 'Bellini',
  website: 'https://www.lonti.com/bellini',
  status: 'Professional project · Discontinued',
  summary: 'An AI-assisted enterprise app builder that helped developers create adaptable web and mobile applications.',
  description:
    'Bellini provided visual tools for building applications, connecting APIs, and adapting business workflows while keeping the resulting experiences fully customizable. The product has since been discontinued.',
  image: { name: 'bellini', widths: [800, 1280], width: 1280, height: 751, alt: 'Bellini app builder interface' },
  technologies: ['Angular', 'TypeScript', 'Node.js', 'LoopBack', 'REST APIs', 'OpenAI', 'Cypress', 'Playwright'],
  contributions: [
    'Built and maintained frontend workflows for visual application building, reusable components, API-connected features, and business-ready templates.',
    'Implemented AI chat integrations and maintained source-control workflows.',
    'Troubleshot and resolved frontend and backend issues involving authorization, data synchronization, concurrency, and third-party integrations.',
    'Developed and maintained automated unit, UI, and end-to-end tests with Jest, Mocha, Cypress, and Playwright, including regression testing and test failure investigation.',
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'scm',
    title: 'Connecting a product to external Git platforms',
    challenge:
      'Connecting a product to several services means handling different rules, access requirements, and outages without making the overall experience confusing or fragile.',
    contribution:
      'Maintained GitHub, GitLab, and Bitbucket connections, including repository and branch features, sign-in and reconnection, and more predictable handling of service responses and changes.',
    flow: ['Sign in', 'Repositories', 'Branches', 'Provider response', 'Reconnect'],
    technologies: ['TypeScript', 'Node.js', 'LoopBack', 'GitHub / GitLab / Bitbucket APIs'],
  },
  {
    id: 'ai',
    title: 'Bringing AI into real application workflows',
    challenge:
      'AI features need to fit real user workflows. Responses must be useful to the application, tools must be used safely, and conversation context should stay coherent.',
    contribution:
      'Implemented AI chat integrations for OpenAI, and Copilot, including structured responses, tool validation and routing, conversation history, and safe handling of provider outcomes.',
    flow: ['Conversation history', 'Structured response', 'Tool validation', 'Routing'],
    technologies: ['OpenAI', 'Copilot', 'TypeScript', 'Node.js'],
  },
  {
    id: 'editing',
    title: 'Flexible editing without losing work',
    challenge:
      'Complex applications need interfaces that help people organize content, adjust settings, preview changes, and keep working without losing progress.',
    contribution:
      'Built and maintained interactive editing workflows, reusable components, configuration forms, content suggestions, previews, automatic saving, and change history.',
    flow: ['Configure', 'Preview', 'Auto-save', 'Change history'],
    technologies: ['Angular', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    id: 'consistency',
    title: 'Keeping shared data consistent',
    challenge:
      'Shared resources and remote services make it possible for updates to conflict, or for a request’s outcome to be unclear. The product needs to preserve work and recover safely.',
    contribution:
      'Contributed to safer shared updates, conflict handling, recovery when service outcomes are uncertain, coordinated data changes, and diagnostics for interrupted workflows.',
    flow: ['Shared update', 'Conflict detected', 'Uncertain outcome', 'Safe recovery', 'Diagnostics'],
    technologies: ['TypeScript', 'MongoDB', 'Node.js', 'WebSockets'],
    aiAssisted: true,
  },
  {
    id: 'quality',
    title: 'Confidence across real user journeys',
    challenge:
      'Teams need confidence that changes work across real user journeys, connected services, and data workflows, not just in isolated examples.',
    contribution:
      'Added and maintained automated checks at several levels, investigated failing tests, improved pipeline feedback, and tested behaviour involving transactions and simultaneous updates.',
    flow: ['Unit', 'API', 'UI', 'End-to-end', 'Pipeline feedback'],
    technologies: ['Jest', 'Mocha', 'Cypress', 'Playwright', 'MongoDB'],
  },
];

/** Career history, newest first, written as release notes. */
export const changelog: ChangelogEntry[] = [
  {
    version: 'v2026',
    title: 'Making complex workflows more dependable',
    scope: 'Reliability · AI-assisted delivery',
    summary:
      'Focused on dependable integrations and data: handling failures, conflicting changes, and uncertain outcomes, with AI-assisted implementation validated through targeted tests.',
    changes: [
      'More recoverable connections to external providers',
      'Consistent data when people or processes make changes at the same time',
      'Safer repository updates and clearer conflict handling',
      'Better handling of provider errors, cancellations, and retries',
      'Diagnostics that help explain and recover interrupted operations',
      'AI model integrations across OpenAI, Gemini, and Claude',
      'Faster feedback from automated test pipelines',
    ],
  },
  {
    version: 'v2025',
    title: 'Connecting products and adding intelligence',
    scope: 'Cross-platform capabilities',
    summary:
      'Worked across application and service boundaries to add secure access, external service connections, source-control workflows, and AI-assisted product capabilities.',
    changes: [
      'Secure access and authorization features',
      'GitHub, GitLab, and Bitbucket connections',
      'Repository, branch, and deployment workflows',
      'AI-assisted technical support and multi-model chat integration',
    ],
  },
  {
    version: 'v2024',
    title: 'Expanding product capabilities',
    scope: 'Applications and services',
    summary:
      'Took on broader application features, improving editing, reusable components, and deployment workflows while making complex interactions easier to maintain.',
    changes: [
      'Interactive application and component experiences',
      'Organizing pages, resources, and reusable elements',
      'Reliable change history and live previews',
      'Deployment and release improvements',
      'Test coverage, maintainability, and dependency updates',
    ],
  },
  {
    version: 'v2023',
    title: 'Building better application experiences',
    scope: 'Frontend Development Team',
    summary:
      'Joined the Frontend Development Team and began improving how people use a complex web application: refining interface behaviour, fixing navigation and component issues, and building a safety net of automated UI tests.',
    changes: [
      'Cypress coverage for important user workflows',
      'Interface improvements and issue resolution',
      'Navigation and reusable component behaviour',
      'Foundations for consistent product testing',
    ],
  },
  {
    version: 'v2022',
    title: 'Starting on the SaaS Development Team',
    scope: 'Applications and templates',
    summary:
      'Began at Toro Cloud Philippines developing applications, reusable components, and application templates with the company’s own platform.',
    changes: [
      'Applications and reusable components built on Toro Cloud solutions',
      'Collaboration with customers and stakeholders on business requirements',
    ],
  },
];
