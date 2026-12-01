import type { CapabilityLayer, CapabilityTool } from '../types/content';

const pro = (...names: string[]): CapabilityTool[] => names.map((name) => ({ name, provenance: 'professional' }));
const personal = (...names: string[]): CapabilityTool[] => names.map((name) => ({ name, provenance: 'personal' }));

/**
 * The layers of a product I work across, from the interface down. The hero schematic
 * and the capabilities matrix both render from this list.
 */
export const capabilityLayers: CapabilityLayer[] = [
  {
    id: 'interface',
    name: 'Interface',
    focus: 'Editors, navigation, configuration tools, modals, and reusable components built from UI/UX designs.',
    tools: [...pro('Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'), ...personal('React', 'Next.js', 'Vite', 'Tailwind CSS')],
  },
  {
    id: 'integration',
    name: 'Integration',
    focus: 'Maintaining source-control connections and implementing AI chat integrations with third-party services.',
    tools: pro(
      'REST APIs',
      'OpenAI API',
      'Gemini API',
      'Claude API',
      'GitHub API',
      'GitLab API',
      'Bitbucket API',
      'OpenAI Responses API',
    ),
  },
  {
    id: 'services',
    name: 'Services',
    focus: 'Controllers, services, repositories, and middleware for authentication, source control, and deployment.',
    tools: pro('Node.js', 'LoopBack', 'WebSockets'),
  },
  {
    id: 'data',
    name: 'Data',
    focus: 'Synchronization, consistency, and changes made by several people or processes at once.',
    tools: [...pro('MongoDB'), ...personal('Supabase')],
  },
  {
    id: 'quality',
    name: 'Quality',
    focus: 'Unit, API, integration, UI, and end-to-end tests, plus regression testing and debugging.',
    tools: [...pro('Jest', 'Mocha', 'Cypress', 'Playwright'), ...personal('Vitest')],
  },
  {
    id: 'workflow',
    name: 'Workflow',
    focus: 'Version control, delivery pipelines, issue tracking, and AI-assisted development.',
    tools: pro('Git', 'CI/CD pipelines', 'Jira', 'GitHub Copilot'),
  },
];

export const practiceAreas: string[] = [
  'Shared TypeScript packages',
  'Authentication and authorization',
  'Git provider connections',
  'Data synchronization and consistency',
  'Concurrent changes and conflict handling',
  'Asynchronous backend processes',
  'Refactoring and dependency upgrades',
  'Accessible, responsive interfaces',
];

export const aiPractice = {
  title: 'How I use AI in my work',
  body: [
    'For my 2026 work, AI coding tools such as GitHub Copilot have assisted with development changes and tests. I frame the problem, review suggested changes against the product context, and validate the result with focused tests, type checks, and builds.',
    'The work is collaborative with AI: not wholly handwritten, and not autonomous.',
  ],
};
