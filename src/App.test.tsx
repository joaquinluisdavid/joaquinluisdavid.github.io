import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { timeline } from './data/experience';
import { skillGroups } from './data/expertise';
import { highlights } from './data/highlights';
import { projects } from './data/projects';
import { aiContributions } from './data/ai-contributions';
import { certificates, cvFileName } from './data/career-resources';
import { aboutParagraphs, profile } from './data/profile';

describe('App', () => {
  it('renders the hero headline and primary calls to action', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: profile.headline })).toBeInTheDocument();
    expect(document.querySelector('header img')?.getAttribute('src')).toMatch(/jld-header-mark\.png$/);
    expect(screen.getByRole('img', { name: /portrait of joaquin luis m\. david/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn profile' })).toHaveAttribute('href', profile.linkedin);
    expect(profile.linkedin).toMatch(/^https:\/\//);
    expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: /explore my experience/i })).toHaveAttribute('href', '#career-journey');
    expect(screen.getByRole('link', { name: /contact me/i })).toHaveAttribute('href', '#contact');
  });

  it('renders every section as a labelled landmark', () => {
    render(<App />);
    for (const name of [/making complex products easier to use/i, /broad toolkit/i, /more about my experience/i, /^Projects$/i, /what you’re building/i]) {
      expect(screen.getByRole('region', { name })).toBeInTheDocument();
    }
  });

  it('links the current CV and certificate verification page', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /more about my experience/i });
    const cvHref = `/${cvFileName}`;

    expect(within(section).getByRole('link', { name: /view cv/i })).toHaveAttribute('href', cvHref);
    expect(within(section).getByRole('link', { name: /download pdf/i })).toHaveAttribute('download');
    expect(within(section).getByRole('link', { name: /verify certificate/i })).toHaveAttribute(
      'href',
      certificates[0]?.url,
    );
  });

  it('distinguishes AI product contributions from AI-assisted development', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /^Projects$/i });
    expect(within(section).getByRole('heading', { name: 'AI features in products' })).toBeInTheDocument();
    expect(within(section).getByRole('heading', { name: 'AI-assisted development' })).toBeInTheDocument();
    expect(aiContributions[1]?.summary).toMatch(/not autonomous/i);
  });

  it('renders one timeline entry per year in order', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /^Projects$/i });
    const items = within(section)
      .getAllByRole('heading', { level: 4 })
      .filter((item) => /^20\d\d/.test(item.textContent ?? ''));
    expect(items.map((item) => item.textContent?.slice(0, 4))).toEqual(['2023', '2024', '2025', '2026']);
  });

  it('combines the career journey and contributions under one experience section', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Career journey' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Selected contributions' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Career highlights' })).not.toBeInTheDocument();
  });

  it('renders all engineering highlights with their detail sections', () => {
    render(<App />);
    expect(highlights).toHaveLength(5);
    for (const highlight of highlights) {
      expect(screen.getByRole('article', { name: highlight.title })).toBeInTheDocument();
    }
  });

  it('renders the Planurse project with its product details', () => {
    render(<App />);
    const section = screen.getByRole('region', { name: /^Projects$/i });
    const project = screen.getByRole('article', { name: 'Planurse' });
    expect(within(project).getByRole('heading', { name: 'Planurse' })).toBeInTheDocument();
    expect(within(project).getByText('Product application')).toBeInTheDocument();
    expect(within(project).getByRole('img', { name: 'Planurse project preview' })).toHaveAttribute('loading', 'lazy');
    expect(within(section).getAllByText(/AI-assisted/i).length).toBeGreaterThan(0);
    const liveLink = within(project).getByRole('link', { name: 'Visit Planurse' });
    expect(liveLink).toHaveAttribute('href', 'https://planurse.vercel.app');
    expect(liveLink).toHaveClass('bg-accent');
    expect(within(project).getByRole('link', { name: 'View Planurse demo preview' })).toHaveAttribute(
      'href',
      'https://planurse.vercel.app/demo',
    );
    expect(projects).toHaveLength(5);
  });

  it('renders Bao & Co. with live and source links but no demo preview', () => {
    render(<App />);
    const project = screen.getByRole('article', { name: 'Bao & Co.' });

    const liveLink = within(project).getByRole('link', { name: 'Visit Bao & Co.' });
    expect(liveLink).toHaveAttribute('href', 'https://baoandcoph.vercel.app');
    expect(liveLink).toHaveClass('bg-accent');
    expect(within(project).queryByRole('link', { name: 'View Bao & Co. demo preview' })).not.toBeInTheDocument();
    expect(within(project).getByRole('link', { name: 'View Bao & Co. source code' })).toHaveAttribute(
      'href',
      'https://github.com/joaquinluisdavid/baoandcoph',
    );
  });

  it('renders Gudtsâ Tea Blends with live and source links', () => {
    render(<App />);
    const project = screen.getByRole('article', { name: 'Gudtsâ Tea Blends' });

    expect(within(project).getByRole('link', { name: 'Visit Gudtsâ Tea Blends' })).toHaveAttribute(
      'href',
      'https://gudtsa.vercel.app',
    );
    expect(within(project).getByRole('link', { name: 'View Gudtsâ Tea Blends source code' })).toHaveAttribute(
      'href',
      'https://github.com/joaquinluisdavid/gudtsa',
    );
  });

  it('renders LAVÈRE with live and source links', () => {
    render(<App />);
    const project = screen.getByRole('article', { name: 'LAVÈRE' });

    expect(within(project).getByRole('link', { name: 'Visit LAVÈRE' })).toHaveAttribute(
      'href',
      'https://lavere.vercel.app',
    );
    expect(within(project).getByRole('link', { name: 'View LAVÈRE source code' })).toHaveAttribute(
      'href',
      'https://github.com/joaquinluisdavid/lavere',
    );
  });

  it('renders VÉRSE Studio with live and source links', () => {
    render(<App />);
    const project = screen.getByRole('article', { name: 'VÉRSE Studio' });

    expect(within(project).getByRole('link', { name: 'Visit VÉRSE Studio' })).toHaveAttribute(
      'href',
      'https://verse-stud.vercel.app',
    );
    expect(within(project).getByRole('link', { name: 'View VÉRSE Studio source code' })).toHaveAttribute(
      'href',
      'https://github.com/joaquinluisdavid/verse',
    );
  });

  it('starts in light mode, toggles to dark, and persists the choice', async () => {
    render(<App />);
    const user = userEvent.setup();
    expect(document.documentElement).not.toHaveClass('dark');

    await user.click(screen.getAllByRole('button', { name: /switch to dark theme/i })[0]!);
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.querySelector('header img')).toHaveAttribute('src', expect.stringMatching(/jld-header-mark\.png$/));
    expect(document.querySelector('header img')).toHaveClass('invert');
  });

  it('opens and closes the mobile navigation', async () => {
    render(<App />);
    const user = userEvent.setup();
    const toggle = screen.getByRole('button', { name: /open menu/i });

    await user.click(toggle);
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /close menu/i }));
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  });

  it('keeps primary navigation focused on the main destinations', () => {
    render(<App />);
    const navigation = screen.getByRole('navigation', { name: 'Primary' });

    expect(within(navigation).getAllByRole('link')).toHaveLength(3);
    expect(within(navigation).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(within(navigation).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
    expect(within(navigation).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(within(navigation).queryByRole('link', { name: 'What I bring' })).not.toBeInTheDocument();
    expect(within(navigation).queryByRole('link', { name: 'CV & credentials' })).not.toBeInTheDocument();
  });
});

describe('content', () => {
  const allContent = JSON.stringify({ profile, aboutParagraphs, skillGroups, timeline, highlights, projects, aiContributions, certificates });

  it('never mentions proprietary names, issue keys, or internal identifiers', () => {
    const forbidden = [/bellini/i, /toro/i, /lonti/i, /BLN-\d+/i, /\b[0-9a-f]{40}\b/i, /bitbucket\.org/i];
    for (const pattern of forbidden) {
      expect(allContent).not.toMatch(pattern);
    }
  });

  it('does not present React as professional experience', () => {
    const frontend = skillGroups.find((group) => group.id === 'frontend');
    expect(frontend?.note).toMatch(/portfolio project/i);
    expect(timeline.some((entry) => entry.focus.join(' ').toLowerCase().includes('react'))).toBe(false);
  });

  it('avoids unsupported seniority claims', () => {
    expect(allContent).not.toMatch(/\b(senior|lead|principal|manager|junior|beginner)\b/i);
  });

  it('clearly describes recent implementation as AI-assisted', () => {
    expect(timeline[3]?.scope).toMatch(/AI-assisted/i);
    expect(timeline[3]?.summary).toMatch(/AI-assisted/i);
    expect(aboutParagraphs.join(' ')).toMatch(/do not claim every line was handwritten/i);
  });

  it('uses product-oriented labels instead of engineering jargon in visible sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Product & Delivery' })).toBeInTheDocument();
    expect(screen.getAllByText('The challenge')).toHaveLength(highlights.length);
  });
});
