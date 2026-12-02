import { sectionMeta } from '../../data/sections';
import type { FeaturedProject, Project } from '../../types/content';
import { Section } from '../ui/Section';
import { FeaturedProjectCase } from '../work/FeaturedProjectCase';

interface WorkProps {
  featured: FeaturedProject[];
  brand: Project[];
}

export function Work({ featured, brand }: WorkProps) {
  const { id, label } = sectionMeta('work');

  return (
    <Section
      id={id}
      label={label}
      title="Interfaces, interactions, and systems"
      description="Things I've designed and built, combining thoughtful interfaces, hands-on development, and AI-assisted workflows."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {[...featured, ...brand].map((project) => (
          <FeaturedProjectCase key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}