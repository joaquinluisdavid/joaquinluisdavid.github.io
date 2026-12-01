import { ArrowUp } from 'lucide-react';
import { ArrowLink } from '../ui/ArrowLink';
import { Container } from '../ui/Container';
import { Mark } from '../ui/Mark';

const SOURCE_URL = 'https://github.com/joaquinluisdavid/joaquinluisdavid.github.io';

export function Footer({ name }: { name: string }) {
  return (
    <footer className="dark border-t border-rule bg-paper text-ink">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 text-sm text-muted">
          <Mark className="h-5 w-5 text-ink" />© {new Date().getFullYear()} {name}
        </p>
        <div className="flex flex-wrap items-center gap-x-6">
          <ArrowLink href={SOURCE_URL} external aria-label="Source on GitHub for this site">
            Source on GitHub
          </ArrowLink>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium">
            <span className="link-draw">Back to top</span>
            <ArrowUp className="h-4 w-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
