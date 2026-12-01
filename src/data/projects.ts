import type { FeaturedProject, Project } from '../types/content';

/** Product applications, presented as case studies. Engineering notes come from each project's README. */
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'planurse',
    name: 'Planurse',
    kind: 'Product application',
    status: 'Personal project',
    year: '2026',
    summary: 'A private planning and learning workspace that helps nursing students and registered nurses organize their work.',
    description:
      'Planurse brings responsibilities, reminders, account onboarding, calendar planning, and notebook entries into one workflow. It is designed for general learning organization, not clinical documentation or patient records.',
    image: { name: 'planurse', format: 'png', widths: [800, 1600], width: 1600, height: 763, alt: 'Planurse dashboard with a monthly calendar' },
    technologies: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vitest'],
    engineeringNotes: [
      'Supabase Auth for sign-up, email confirmation, password recovery, and profile onboarding.',
      'Owner-scoped row-level security policies, plus composite foreign keys that prevent cross-account links.',
      'A data-access boundary that maps database rows to the app model and writes only changed rows.',
      'A drag-to-reschedule calendar with an equivalent keyboard and mobile edit flow.',
      'A public, read-only demo route with fictional data that never writes to the database.',
    ],
    links: {
      live: 'https://planurse.vercel.app',
      demo: 'https://planurse.vercel.app/demo',
      source: 'https://github.com/joaquinluisdavid/planurse',
    },
  },
  {
    id: 'noureva',
    name: 'NOURÉVA',
    kind: 'Product application',
    status: 'Concept project',
    year: '2026',
    summary: 'A digital wellness platform that helps people understand and improve the rhythms of everyday health.',
    description:
      'NOURÉVA brings nutrition, hydration, activity, and sleep into one calm, privacy-aware workspace with daily logging, progress insights, and an approachable dashboard.',
    image: { name: 'noureva', format: 'png', widths: [800, 1600], width: 1600, height: 763, alt: 'NOURÉVA wellness dashboard' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    engineeringNotes: [
      'Meal search through a server-side route to the USDA FoodData Central API, keeping the API key off the client.',
      'Light, dark, and system themes applied by an inline script before first paint.',
      'Semantic colour tokens so every component follows the active theme.',
    ],
    links: {
      live: 'https://noureva-wellness.vercel.app',
      source: 'https://github.com/joaquinluisdavid/noureva',
    },
  },
];

/** Brand and marketing experiences, presented as a compact index. */
export const brandProjects: Project[] = [
  {
    id: 'verse',
    name: 'VÉRSE Studio',
    kind: 'Brand experience',
    status: 'Concept project',
    year: '2026',
    summary: 'A creative and digital marketing agency experience built to make brand stories feel memorable.',
    description:
      'Explores responsive storytelling through expressive typography, restrained motion, case-study pages, and a data-driven content system for fictional client work.',
    image: { name: 'verse', format: 'png', widths: [800, 1600], width: 1600, height: 763, alt: 'VÉRSE Studio homepage' },
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    links: { live: 'https://verse-stud.vercel.app', source: 'https://github.com/joaquinluisdavid/verse' },
  },
  {
    id: 'lavere',
    name: 'LAVÈRE',
    kind: 'Brand experience',
    status: 'Concept project',
    year: '2026',
    summary: 'A cinematic hospitality experience that helps guests discover a rooftop bar, its menu, and reservations.',
    description:
      'Pairs editorial art direction with immersive storytelling, a signature menu, gallery, reservations flow, and responsive motion.',
    image: { name: 'lavere', format: 'png', widths: [800, 1600], width: 1600, height: 763, alt: 'LAVÈRE rooftop bar homepage' },
    technologies: ['React', 'TypeScript', 'Vite', 'Motion'],
    links: { live: 'https://lavere.vercel.app', source: 'https://github.com/joaquinluisdavid/lavere' },
  },
  {
    id: 'bao-and-co',
    name: 'Bao & Co.',
    kind: 'Brand experience',
    status: 'Demo project',
    year: '2026',
    summary: 'A warm, approachable website that helps a local food business turn curiosity into visits.',
    description:
      'Presents the menu, story, gallery, promotions, and location in a food-focused experience designed to help customers discover and visit the business.',
    image: { name: 'bao-and-co', format: 'png', widths: [800, 1600], width: 1600, height: 763, alt: 'Bao & Co. homepage' },
    technologies: ['React', 'TypeScript', 'Vite'],
    links: { live: 'https://baoandcoph.vercel.app', source: 'https://github.com/joaquinluisdavid/baoandcoph' },
  },
  {
    id: 'gudtsa',
    name: 'Gudtsâ Tea Blends',
    kind: 'Brand experience',
    status: 'Demo project',
    year: '2026',
    summary: 'A menu-led brand experience that makes locally inspired tea blends easier to discover.',
    description:
      'Combines product discovery, interactive filtering, brand storytelling, and a lightweight shopping experience in a warm, editorial interface.',
    image: { name: 'gudtsa', widths: [800, 1600], width: 1600, height: 900, alt: 'Gudtsâ Tea Blends storefront signage' },
    technologies: ['React', 'TypeScript', 'Vite'],
    links: { live: 'https://gudtsa.vercel.app', source: 'https://github.com/joaquinluisdavid/gudtsa' },
  },
];
