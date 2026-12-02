import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { aiPractice, capabilityLayers, practiceAreas } from './data/capabilities';
import { bellini, caseStudies, changelog, roles } from './data/experience';
import { aboutParagraphs, credentials, cvFileName, keyFacts, profile } from './data/profile';
import { brandProjects, featuredProjects } from './data/projects';
import { pageSections } from './data/sections';
import { describeOffset, zoneOffsetMinutes } from './hooks/useLocalTime';

const cvHref = `/${cvFileName}`;
const cvViewHref = '/cv.html';

describe('App', () => {
  it('leads with identity, a role, and primary and secondary calls to action', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByText(profile.role, { selector: 'p' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: profile.portrait.alt })).toHaveAttribute('loading', 'eager');
    expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /read my experience/i })).toHaveAttribute('href', '#experience');
    expect(screen.getAllByRole('link', { name: 'View CV (PDF)' })[0]).toHaveAttribute('href', cvViewHref);
    expect(screen.getByRole('link', { name: 'Facebook profile' })).toHaveAttribute('href', profile.facebook);
  });

  it('renders every page section as a labelled landmark, in navigation order', () => {
    render(<App />);
    const navigation = screen.getByRole('navigation', { name: 'Primary' });
    const navLinks = within(navigation).getAllByRole('link');

    expect(navLinks.map((link) => link.getAttribute('href'))).toEqual(pageSections.map((section) => `#${section.id}`));
    for (const section of pageSections) {
      const region = document.getElementById(section.id);
      expect(region).toHaveAttribute('aria-labelledby', `${section.id}-heading`);
      expect(screen.getByRole('region', { name: region?.querySelector('h2')?.textContent ?? '' })).toBe(region);
    }
  });

  it('presents featured projects as case studies with their links', () => {
    render(<App />);
    expect(screen.getByText("Things I've designed and built, combining thoughtful interfaces, hands-on development, and AI-assisted workflows.")).toBeInTheDocument();
    for (const project of featuredProjects) {
      const article = screen.getByRole('article', { name: project.name });
      expect(within(article).getByRole('img', { name: project.image.alt })).toHaveAttribute('loading', 'lazy');
      expect(within(article).getAllByRole('listitem').length).toBeGreaterThanOrEqual(project.engineeringNotes.length);
      if (project.links.live) {
        expect(within(article).getByRole('link', { name: `Visit ${project.name} live site` })).toHaveAttribute('href', project.links.live);
      }
      if (project.links.demo) {
        expect(within(article).getByRole('link', { name: `${project.name} demo walkthrough` })).toHaveAttribute('href', project.links.demo);
      }
      if (project.links.source) {
        expect(within(article).getByRole('link', { name: `View ${project.name} source code` })).toHaveAttribute(
          'href',
          project.links.source,
        );
      }
    }
  });

  it('presents every brand experience with the same case-study treatment', () => {
    render(<App />);

    for (const item of brandProjects) {
      const article = screen.getByRole('article', { name: item.name });
      expect(within(article).getByRole('img', { name: item.image.alt })).toHaveAttribute('loading', 'lazy');
      expect(within(article).getByText(item.description)).toBeInTheDocument();
      expect(within(article).getByRole('link', { name: `Visit ${item.name} live site` })).toHaveAttribute('href', item.links.live);
      if (item.links.source) {
        expect(within(article).getByRole('link', { name: `View ${item.name} source code` })).toHaveAttribute('href', item.links.source);
      }
    }
  });

  it('presents experience as roles, the Bellini product, case studies, and a changelog', () => {
    render(<App />);
    const experience = screen.getByRole('region', { name: 'Career history and product work' });

    for (const role of roles) {
      expect(within(experience).getByRole('heading', { name: role.title })).toBeInTheDocument();
      expect(within(experience).getByText(role.period)).toBeInTheDocument();
    }
    expect(within(experience).getByRole('img', { name: bellini.image.alt })).toBeInTheDocument();
    expect(within(experience).getByRole('link', { name: 'View Bellini website' })).toHaveAttribute('href', bellini.website);

    for (const study of caseStudies) {
      const article = within(experience).getByRole('article', { name: study.title });
      const flow = within(article).getByRole('list', { name: `${study.title}: workflow` });
      expect(within(flow).getAllByRole('listitem')).toHaveLength(study.flow.length);
    }

    const versions = within(experience)
      .getAllByText(/^v20\d\d$/)
      .map((node) => node.textContent);
    expect(versions).toEqual(changelog.map((entry) => entry.version));
    expect(versions).toEqual([...versions].sort().reverse());
  });

  it('renders the capability matrix with honest provenance, practice areas, and the AI statement once', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /tools, and where i’ve used them/i });

    for (const layer of capabilityLayers) {
      expect(within(section).getByRole('heading', { name: layer.name })).toBeInTheDocument();
    }
    const personalTools = capabilityLayers.flatMap((layer) => layer.tools).filter((tool) => tool.provenance === 'personal');
    for (const tool of personalTools) {
      expect(within(section).getByText(tool.name).closest('li')).toHaveTextContent('(personal projects)');
    }
    for (const area of practiceAreas) {
      expect(within(section).getByText(area)).toBeInTheDocument();
    }
    expect(screen.getAllByRole('heading', { name: aiPractice.title })).toHaveLength(1);
  });

  it('keeps the engineering stack in the capabilities section', () => {
    render(<App />);
    expect(screen.queryByRole('figure', { name: /where i work in the stack/i })).not.toBeInTheDocument();
    const section = screen.getByRole('region', { name: /tools, and where i’ve used them/i });
    for (const layer of capabilityLayers) {
      expect(within(section).getByRole('heading', { name: layer.name })).toBeInTheDocument();
    }
  });

  it('offers CV access and verifiable credentials in About', () => {
    render(<App />);
    const about = screen.getByRole('region', { name: /who I am as a developer/i });

    expect(within(about).getByRole('link', { name: 'View work experience' })).toHaveAttribute('href', '#experience');
    expect(within(about).getByRole('link', { name: 'View CV (PDF)' })).toHaveAttribute('href', cvViewHref);
    expect(within(about).getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute('href', cvHref);
    expect(within(about).getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute('download');
    const certificate = credentials.find((credential) => credential.label === 'Certification');
    const recognition = credentials.find((credential) => credential.label === 'Recognition');
    expect(within(about).getByRole('link', { name: /^verify certificate/i })).toHaveAttribute('href', certificate?.url);
    expect(within(about).getByRole('link', { name: /^read announcement/i })).toHaveAttribute('href', recognition?.url);
    expect(within(about).queryByRole('img', { name: profile.portrait.alt })).not.toBeInTheDocument();
  });

  it('copies the email address and announces the result', async () => {
    render(<App />);
    const user = userEvent.setup();

    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute('href', `mailto:${profile.email}`);
    await user.click(screen.getByRole('button', { name: 'Copy address' }));

    expect(await navigator.clipboard.readText()).toBe(profile.email);
    expect(screen.getByRole('status')).toHaveTextContent(/copied/i);
  });

  it('shows visible feedback when copying fails', async () => {
    render(<App />);
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'));

    await user.click(screen.getByRole('button', { name: 'Copy address' }));

    expect(screen.getByRole('button', { name: 'Copy failed' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/select the email address/i);
  });

  it('gives Contact the same CV links as About and a machine-readable local time', () => {
    render(<App />);
    const contact = screen.getByRole('region', { name: /get in touch/i });

    expect(within(contact).getByRole('link', { name: 'Send an email' })).toHaveAttribute('href', `mailto:${profile.email}`);
    expect(within(contact).getByRole('link', { name: 'View CV (PDF)' })).toHaveAttribute('href', cvViewHref);
    expect(within(contact).getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute('href', cvHref);
    expect(within(contact).getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', profile.facebook);
    expect(contact.querySelector('time')?.getAttribute('datetime')).toMatch(/^\d{2}:\d{2}\+08:00$/);
  });

  it('opens the mobile menu with focus inside, and closes it with Escape', async () => {
    render(<App />);
    const user = userEvent.setup();
    const toggle = screen.getByRole('button', { name: 'Open menu' });

    await user.click(toggle);
    const mobileNav = screen.getByRole('navigation', { name: 'Mobile' });
    expect(within(mobileNav).getAllByRole('link')[0]).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();

    await user.click(toggle);
    await user.click(within(screen.getByRole('navigation', { name: 'Mobile' })).getByRole('link', { name: /contact/i }));
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  });

  it('defaults to dark until the visitor chooses a theme, then persists the choice', async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({ ...originalMatchMedia(query), matches: false })) as typeof window.matchMedia;

    try {
      render(<App />);
      const user = userEvent.setup();
      expect(document.documentElement).toHaveClass('dark');
      expect(localStorage.getItem('theme')).toBeNull();

      const [themeSwitch] = screen.getAllByRole('switch', { name: 'Dark theme' });
      expect(themeSwitch).toHaveAttribute('aria-checked', 'true');
      await user.click(themeSwitch!);
      expect(document.documentElement).not.toHaveClass('dark');
      expect(themeSwitch).toHaveAttribute('aria-checked', 'false');
      expect(localStorage.getItem('theme')).toBe('light');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('restores a saved theme over the system preference', () => {
    localStorage.setItem('theme', 'dark');
    render(<App />);
    expect(document.documentElement).toHaveClass('dark');
  });
});

describe('local time offsets', () => {
  it('measures a zone against UTC, including half-hour zones and seconds', () => {
    const date = new Date('2026-12-01T13:31:45.500Z');
    expect(zoneOffsetMinutes('Asia/Manila', date)).toBe(480);
    expect(zoneOffsetMinutes('Asia/Kolkata', date)).toBe(330);
    expect(zoneOffsetMinutes('America/New_York', date)).toBe(-300);
  });

  it('describes the difference from the visitor', () => {
    expect(describeOffset(0)).toBe('same time as you');
    expect(describeOffset(180)).toBe('3h ahead of you');
    expect(describeOffset(-90)).toBe('1h 30m behind you');
    expect(describeOffset(30)).toBe('30m ahead of you');
  });
});

describe('content guardrails', () => {
  const allContent = JSON.stringify({
    profile,
    keyFacts,
    aboutParagraphs,
    credentials,
    featuredProjects,
    brandProjects,
    roles,
    bellini,
    caseStudies,
    changelog,
    capabilityLayers,
    practiceAreas,
    aiPractice,
  });

  it('never mentions issue keys or internal identifiers', () => {
    for (const pattern of [/BLN-\d+/i, /\b[0-9a-f]{40}\b/i, /bitbucket\.org/i]) {
      expect(allContent).not.toMatch(pattern);
    }
  });

  it('avoids unsupported seniority claims', () => {
    expect(allContent).not.toMatch(/\b(senior|lead|principal|manager|junior|beginner)\b/i);
  });

  it('does not present React as professional experience', () => {
    const tools = capabilityLayers.flatMap((layer) => layer.tools);
    expect(tools.find((tool) => tool.name === 'React')?.provenance).toBe('personal');
    expect(JSON.stringify({ roles, bellini, caseStudies, changelog })).not.toMatch(/\bReact\b/);
  });

  it('describes AI-assisted work plainly', () => {
    const statement = aiPractice.body.join(' ');
    expect(statement).toMatch(/not wholly handwritten/i);
    expect(statement).toMatch(/not autonomous/i);
    expect(changelog[0]?.scope).toMatch(/AI-assisted/i);
  });

  it('links only to secure external URLs', () => {
    const urls = allContent.match(/https?:\/\/[^"\s]+/g) ?? [];
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\//);
    }
  });
});
