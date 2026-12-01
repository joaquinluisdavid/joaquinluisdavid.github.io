import { sectionMeta } from '../../data/sections';
import type { Credential, KeyFact } from '../../types/content';
import { ArrowLink } from '../ui/ArrowLink';
import { Section } from '../ui/Section';

interface AboutProps {
  paragraphs: string[];
  keyFacts: KeyFact[];
  credentials: Credential[];
  cvUrl: string;
  cvDownloadUrl: string;
}

export function About({ paragraphs, keyFacts, credentials, cvUrl, cvDownloadUrl }: AboutProps) {
  const { id, label } = sectionMeta('about');
  const [lede, ...rest] = paragraphs;

  return (
    <Section id={id} label={label} title="Frontend development across interfaces and services">
      <div className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {lede ? <p className="text-xl leading-snug tracking-tight sm:text-2xl sm:leading-snug">{lede}</p> : null}
          <div className="mt-8 space-y-5 leading-relaxed text-muted">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-7">
            <ArrowLink href="#experience">
              View work experience
            </ArrowLink>
          </div>
        </div>

        <div className="lg:col-span-3 lg:col-start-10">
          <dl className="border-t border-rule-strong">
            {credentials.map((credential) => (
              <div key={credential.label} className="border-b border-rule py-5">
                <dt className="text-label text-muted">{credential.label}</dt>
                <dd className="mt-2 font-medium leading-snug">{credential.value}</dd>
                {credential.detail ? <dd className="mt-1 text-sm text-muted">{credential.detail}</dd> : null}
                {credential.url ? (
                  <dd className="mt-3">
                    <ArrowLink href={credential.url} external aria-label={`${credential.linkLabel ?? 'Learn more'}: ${credential.value}`}>
                      {credential.linkLabel ?? 'Learn more'}
                    </ArrowLink>
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <ArrowLink href={cvUrl} external aria-label="View CV (PDF)">
              View CV
            </ArrowLink>
            <ArrowLink href={cvDownloadUrl} download aria-label="Download CV (PDF)">
              Download CV
            </ArrowLink>
          </div>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-rule lg:grid-cols-4">
        {keyFacts.map((fact, index) => (
          <div
            key={fact.label}
            className={`flex flex-col-reverse justify-end gap-2 py-6 pr-4 sm:py-8 ${index % 2 === 1 ? 'border-l border-rule pl-4 sm:pl-6' : ''} ${
              index > 1 ? 'border-t border-rule lg:border-t-0' : ''
            } ${index === 2 ? 'lg:border-l lg:pl-6' : ''}`}
          >
            <dt className="max-w-[24ch] text-sm leading-snug text-muted">{fact.label}</dt>
            <dd className="text-display-md tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
