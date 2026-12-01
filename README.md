## Hi there 👋

I'm Joaquin Luis M. David, a Frontend Developer who works across web
products, connected services, AI-powered features, and dependable user workflows.

Explore my [developer portfolio](https://joaquinluisdavid.github.io/).

## Portfolio project

This profile repository also contains the portfolio site, built with React,
TypeScript, Vite, Tailwind CSS v4, Geist (self-hosted via Fontsource), and
Lucide React. Motion is plain CSS driven by a small `IntersectionObserver` hook;
there is no animation library.

### Structure

- `src/data/` — all site content as typed modules. Edit copy, projects, and
  experience here; `sections.ts` controls section order, numbering, and navigation.
- `src/types/content.ts` — content types.
- `src/components/sections/` — one component per page section.
- `src/components/work/`, `src/components/experience/` — section building blocks.
- `src/components/ui/` — shared primitives (links, images, reveal, flow diagram).
- `src/index.css` — design tokens (Midnight Engineering: navy and cobalt, light and
  dark), the fluid type scale, and motion. Components use semantic token names
  (`paper`, `raised`, `ink`, `muted`, `rule`, `accent`, `accent-fill`, `signal`),
  never raw colours. Adding the `dark` class to any element re-scopes it to the
  dark palette; the Contact section and footer use this in both themes.

### Images

Screenshots live in `public/media/` as WebP files named `<name>-<width>.webp`
(for example `planurse-800.webp` and `planurse-1501.webp`). Each content entry
lists its `widths`, and `ResponsiveImage` builds the `srcset` from them. When
adding an image, export it at those widths and record the largest file's
intrinsic `width` and `height`.

### Run locally

Requirements: Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

### Test and build

```bash
npm run lint
npm test
npm run typecheck
npm run build
npm run preview
```