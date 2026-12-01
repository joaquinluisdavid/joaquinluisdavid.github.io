import type { CaseStudy as CaseStudyContent } from '../../types/content';
import { FlowDiagram } from '../ui/FlowDiagram';

interface CaseStudyProps {
  study: CaseStudyContent;
}

export function CaseStudy({ study }: CaseStudyProps) {
  const headingId = `case-${study.id}`;

  return (
    <article aria-labelledby={headingId} className="grid gap-x-6 gap-y-6 border-t border-rule py-10 sm:py-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        {study.aiAssisted ? <p className="text-label text-muted">AI-assisted implementation</p> : null}
        <h4 id={headingId} className="mt-3 max-w-sm text-display-md">
          {study.title}
        </h4>
      </div>

      <div className="lg:col-span-8">
        <dl className="grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-label text-muted">The challenge</dt>
            <dd className="mt-2 leading-relaxed">{study.challenge}</dd>
          </div>
          <div>
            <dt className="text-label text-muted">My contribution</dt>
            <dd className="mt-2 leading-relaxed">{study.contribution}</dd>
          </div>
        </dl>
        <div className="mt-8">
          <FlowDiagram steps={study.flow} label={`${study.title}: workflow`} />
        </div>
        <p className="mt-6 text-label text-muted">
          <span className="sr-only">Technologies: </span>
          {study.technologies.join(' / ')}
        </p>
      </div>
    </article>
  );
}
