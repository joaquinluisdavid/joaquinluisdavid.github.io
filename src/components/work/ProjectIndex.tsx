import { ArrowUpRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { hostOf } from '../../lib/media';
import type { Project } from '../../types/content';
import { Frame } from '../ui/Frame';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { ProjectLinks } from './ProjectLinks';

interface ProjectIndexProps {
  projects: Project[];
  codePrefix: string;
}

const rowColumns = 'grid-cols-[3rem_1fr_auto_1.25rem] sm:grid-cols-[4rem_1fr_9rem_3.5rem_1.25rem]';

/**
 * Compact, expandable project list (WAI-ARIA accordion pattern). On wide screens a sticky
 * pane previews whichever row is hovered, focused, or open; on small screens the preview
 * image appears inside the expanded row instead.
 */
export function ProjectIndex({ projects, codePrefix }: ProjectIndexProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const previewId = hoverId ?? openId ?? projects[0]?.id;
  const previewProject = projects.find((project) => project.id === previewId);
  const previewName = previewProject?.name;
  const previewHost = hostOf(previewProject?.links.live);

  return (
    <div className="grid gap-x-6 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <div aria-hidden="true" className={`hidden gap-x-2 border-b border-rule-strong pb-3 pr-11 text-label text-muted sm:grid ${rowColumns}`}>
          <span>No.</span>
          <span>Project</span>
          <span>Type</span>
          <span>Year</span>
          <span />
        </div>
        <ol onMouseLeave={() => setHoverId(null)}>
          {projects.map((project, index) => {
            const open = openId === project.id;
            const detailsId = `${project.id}-details`;
            const nameId = `project-${project.id}`;
            return (
              <li key={project.id} className="border-b border-rule" onMouseEnter={() => setHoverId(project.id)}>
                <article aria-labelledby={nameId}>
                  <div className="flex items-center">
                    <h3 className="flex-1">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={detailsId}
                        onClick={() => setOpenId(open ? null : project.id)}
                        onFocus={() => setHoverId(project.id)}
                        onBlur={() => setHoverId(null)}
                        className={`group grid min-h-16 w-full items-center gap-x-2 py-4 text-left ${rowColumns}`}
                      >
                        <span aria-hidden="true" className="text-label text-accent">
                          {codePrefix}-{String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          id={nameId}
                          className="text-display-md transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5"
                        >
                          {project.name}
                        </span>
                        <span aria-hidden="true" className="hidden text-label text-muted sm:block">
                          {project.status}
                        </span>
                        <span aria-hidden="true" className="text-label text-muted">
                          {project.year}
                        </span>
                        <Plus
                          aria-hidden="true"
                          className={`h-4 w-4 justify-self-end transition-transform duration-300 ${open ? 'rotate-45 text-accent' : 'text-muted group-hover:text-ink'}`}
                        />
                      </button>
                    </h3>
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.name} live site`}
                        className="group/live inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-sunken hover:text-accent"
                      >
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}
                  </div>

                  <div id={detailsId} hidden={!open} className="pb-8 sm:pl-[4.5rem]">
                    <Frame label={hostOf(project.links.live) ?? project.name} className="mb-6 lg:hidden">
                      <ResponsiveImage image={project.image} sizes="100vw" className="aspect-[1.95/1] w-full object-cover object-top" />
                    </Frame>
                    <p className="text-label text-muted">
                      {project.kind} · {project.status} · {project.year}
                    </p>
                    <p className="mt-3 max-w-xl text-lg leading-snug tracking-tight">{project.summary}</p>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.description}</p>
                    <p className="mt-5 text-label text-muted">
                      <span className="sr-only">Built with </span>
                      {project.technologies.join(' / ')}
                    </p>
                    <div className="mt-3">
                      <ProjectLinks name={project.name} links={project.links} includeLive={false} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
        <Frame label={previewHost ?? 'Preview'} annotation={previewName} className="sticky top-24">
          <div className="relative aspect-[1.95/1] overflow-hidden">
            {projects.map((project) => (
              <ResponsiveImage
                key={project.id}
                image={project.image}
                sizes="(min-width: 1344px) 520px, 40vw"
                decorative
                className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-500 ease-out-expo ${
                  project.id === previewId ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                }`}
              />
            ))}
          </div>
        </Frame>
      </div>
    </div>
  );
}
