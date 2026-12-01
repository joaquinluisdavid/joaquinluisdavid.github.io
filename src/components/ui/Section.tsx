import type { ReactNode } from 'react';
import { Container } from './Container';

interface SectionProps {
  id: string;
  label: string;
  title: string;
  description?: string;
  /** `midnight` renders the section in the dark palette regardless of the active theme. */
  tone?: 'default' | 'midnight';
  children: ReactNode;
}

/**
 * The heading block never animates, so in-page anchor jumps always land on visible content.
 */
export function Section({ id, label, title, description, tone = 'default', children }: SectionProps) {
  const headingId = `${id}-heading`;
  const toneClass = tone === 'midnight' ? 'dark border-t border-rule bg-paper text-ink' : '';
  return (
    <section id={id} aria-labelledby={headingId} className={`py-16 sm:py-20 lg:py-24 ${toneClass}`}>
      <Container>
        <header className="relative grid gap-x-6 gap-y-5 border-t border-rule-strong pt-5 lg:grid-cols-12">
          <p className="text-label text-muted lg:col-span-3">{label}</p>
          <div className="lg:col-span-9">
            <h2 id={headingId} className="max-w-4xl text-display-lg">
              {title}
            </h2>
            {description ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description}</p> : null}
          </div>
        </header>
        <div className="mt-14 sm:mt-20">{children}</div>
      </Container>
    </section>
  );
}
