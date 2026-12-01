import { hostOf } from '../../lib/media';
import type { Project } from '../../types/content';
import { Frame } from '../ui/Frame';
import { Reveal } from '../ui/Reveal';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { ProjectLinks } from './ProjectLinks';

interface FeaturedProjectCaseProps {
  project: Project;
}

function hasEngineeringNotes(project: Project): project is Project & { engineeringNotes: string[] } {
  return 'engineeringNotes' in project && Array.isArray(project.engineeringNotes);
}

/** Technical project card: a visual preview, concise project metadata, and the implementation details behind it. */
export function FeaturedProjectCase({ project }: FeaturedProjectCaseProps) {
  const headingId = `project-${project.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-rule-strong bg-raised shadow-[0_1px_0_var(--color-rule),0_24px_50px_-36px_rgb(8_13_24/0.55)] transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_1px_0_var(--color-rule),0_28px_58px_-34px_rgb(8_13_24/0.7)]"
    >
      <Reveal>
        <Frame label={hostOf(project.links.live) ?? project.name} className="rounded-none border-0 border-b border-rule-strong shadow-none">
          <div className="aspect-[2.1/1] overflow-hidden bg-sunken">
            <ResponsiveImage
              image={project.image}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.01] dark:brightness-[0.94]"
            />
          </div>
        </Frame>
      </Reveal>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <header>
          <div className="flex items-center justify-between gap-4 text-label text-muted">
            <span>{project.kind}</span>
            <span>{project.year}</span>
          </div>
          <h3 id={headingId} className="mt-3 text-display-md">
            {project.name}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
        </header>

        <div className="mt-6 border-t border-rule pt-4">
          <h4 className="text-label text-muted">Built with</h4>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded border border-rule-strong bg-sunken px-2 py-1 text-label text-ink">
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-6 border-t border-rule pt-4">
          <h4 className="text-label text-muted">Engineering decisions</h4>
          {hasEngineeringNotes(project) ? (
            <ol className="mt-3 space-y-2">
              {project.engineeringNotes.map((note, index) => (
                <li key={note} className="flex gap-3 text-[0.9rem] leading-snug text-muted">
                  <span aria-hidden="true" className="text-label shrink-0 pt-0.5 text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {note}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
          )}
        </div>

        <div className="mt-auto border-t border-rule pt-5">
          <ProjectLinks name={project.name} links={project.links} />
        </div>
      </div>
    </article>
  );
}
