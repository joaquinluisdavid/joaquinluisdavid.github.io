import { Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLocalTime } from '../../hooks/useLocalTime';
import { sectionMeta } from '../../data/sections';
import type { Profile } from '../../types/content';
import { ArrowLink } from '../ui/ArrowLink';
import { ButtonLink } from '../ui/ButtonLink';
import { CopyButton } from '../ui/CopyButton';
import { Section } from '../ui/Section';

interface ContactProps {
  profile: Profile;
  cvUrl: string;
  cvDownloadUrl: string;
}

/** One row of the contact sheet, aligned to the section header's 12-column grid. */
function Row({ term, children, className = 'border-rule py-6' }: { term: string; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-x-6 gap-y-3 border-t lg:grid-cols-12 ${className}`}>
      <dt className="text-label text-muted lg:col-span-3 lg:pt-1">{term}</dt>
      <dd className="min-w-0 lg:col-span-9">{children}</dd>
    </div>
  );
}

export function Contact({ profile, cvUrl, cvDownloadUrl }: ContactProps) {
  const { id, label } = sectionMeta('contact');
  const { time, dateTime, relative } = useLocalTime(profile.timeZone);
  const [emailUser, emailDomain] = profile.email.split('@');
  const mailto = `mailto:${profile.email}`;

  return (
    <Section
      id={id}
      label={label}
      tone="midnight"
      title="Looking to improve your product’s interface? Get in touch."
      description="I’m open to frontend opportunities and collaborations."
    >
      <dl className="border-b border-rule">
        <Row term="Email" className="border-rule-strong py-10 sm:py-12">
          <a
            href={mailto}
            aria-label={profile.email}
            className="link-draw inline-block max-w-full text-[clamp(1.6rem,0.9rem+3vw,3.5rem)] font-medium leading-tight tracking-[-0.035em] transition-colors hover:text-accent"
          >
            {/* Allow a line break only before the domain on narrow screens. */}
            {emailUser}
            <wbr />@{emailDomain}
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href={mailto}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send an email
            </ButtonLink>
            <CopyButton value={profile.email} label="Copy address" subject="Email address" />
          </div>
        </Row>

        <Row term="Based in">
          <p>{profile.location}</p>
          <p className="mt-1 text-sm text-muted">
            <time dateTime={dateTime} className="font-mono tabular-nums text-ink">
              {time}
            </time>{' '}
            local time ({profile.timeZoneLabel}) · {relative}
          </p>
        </Row>

        <Row term="Availability">
          <p className="flex items-center gap-2.5">
            <span className="status-dot" data-live="" aria-hidden="true" />
            {profile.availability}
          </p>
        </Row>

        <Row term="Elsewhere" className="border-rule py-3 lg:items-center lg:[&>dt]:pt-0">
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <ArrowLink href={profile.github} external>
                GitHub
              </ArrowLink>
            </li>
            <li>
              <ArrowLink href={profile.linkedin} external>
                LinkedIn
              </ArrowLink>
            </li>
            <li>
              <ArrowLink href={profile.facebook} external>
                Facebook
              </ArrowLink>
            </li>
            <li>
              <ArrowLink href={cvUrl} external aria-label="View CV (PDF)">
                View CV
              </ArrowLink>
            </li>
            <li>
              <ArrowLink href={cvDownloadUrl} download aria-label="Download CV (PDF)">
                Download CV
              </ArrowLink>
            </li>
          </ul>
        </Row>
      </dl>
    </Section>
  );
}
