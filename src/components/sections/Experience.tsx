import type { ReactNode } from 'react';
import { sectionMeta } from '../../data/sections';
import type { CaseStudy as CaseStudyContent, ChangelogEntry, EmployerProduct, Role } from '../../types/content';
import { CaseStudy } from '../experience/CaseStudy';
import { Changelog } from '../experience/Changelog';
import { ArrowLink } from '../ui/ArrowLink';
import { Frame } from '../ui/Frame';
import { Reveal } from '../ui/Reveal';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { Section } from '../ui/Section';

interface ExperienceProps {
  roles: Role[];
  product: EmployerProduct;
  caseStudies: CaseStudyContent[];
  changelog: ChangelogEntry[];
}

function Subsection({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="mt-20 first:mt-0 sm:mt-24">
      <div className="mb-8 grid gap-x-6 gap-y-3 lg:grid-cols-12">
        <h3 className="text-display-md lg:col-span-7">{title}</h3>
        {note ? <p className="leading-relaxed text-muted lg:col-span-5">{note}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function Experience({ roles, product, caseStudies, changelog }: ExperienceProps) {
  const { id, label } = sectionMeta('experience');

  return (
    <Section
      id={id}
      label={label}
      title="Career history and product work"
      description="A record of the roles, products, and systems I’ve worked on, starting with my experience at Lonti."
    >
      <Subsection title="Career history">
        <ol className="border-t border-rule-strong">
          {roles.map((role) => (
            <li key={role.period} className="grid gap-x-6 gap-y-4 border-b border-rule py-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="text-label text-muted">{role.period}</p>
                <h4 className="mt-2 text-xl font-medium tracking-tight">{role.title}</h4>
                <p className="mt-1 text-sm text-muted">
                  {role.company}
                  <br />
                  {role.location}
                </p>
              </div>
              <p className="leading-relaxed text-muted lg:col-span-4">{role.summary}</p>
              <div className="lg:col-span-5">
                <h5 className="text-label text-muted">Scope</h5>
                <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                  {role.scope.map((item) => (
                    <li key={item} className="flex gap-2.5 border-b border-rule py-2 text-sm leading-snug">
                      <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Subsection>

      <Subsection title={product.name} note="Professional product work at Lonti.">
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <Frame label={`${product.name} · enterprise app builder`} annotation="Discontinued">
              <ResponsiveImage
                image={product.image}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[1.7/1] w-full object-cover object-top"
              />
            </Frame>
          </Reveal>
          <div className="lg:col-span-5">
            <p className="text-label text-muted">{product.status}</p>
            <p className="mt-4 leading-relaxed">{product.description}</p>
            <ul className="mt-6 border-t border-rule">
              {product.contributions.map((item) => (
                <li key={item} className="flex gap-3 border-b border-rule py-3 text-[0.95rem] leading-snug">
                  <span aria-hidden="true" className="font-mono text-accent">
                    +
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-label text-muted">
              <span className="sr-only">Technologies: </span>
              {product.technologies.join(' / ')}
            </p>
            <ArrowLink href={product.website} external aria-label={`View ${product.name} website`} className="mt-4">
              View {product.name}
            </ArrowLink>
          </div>
        </div>
      </Subsection>

      <Subsection
        title="Case studies"
        note="Selected problems I helped solve on Bellini, each with the workflow it covers."
      >
        <div className="border-b border-rule">
          {caseStudies.map((study) => (
            <CaseStudy key={study.id} study={study} />
          ))}
        </div>
      </Subsection>

      <Subsection title="Changelog" note="How the Bellini work grew, year by year, written like release notes.">
        <Changelog entries={changelog} />
      </Subsection>
    </Section>
  );
}
