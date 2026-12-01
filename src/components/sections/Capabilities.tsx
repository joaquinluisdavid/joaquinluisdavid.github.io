import { sectionMeta } from '../../data/sections';
import type { CapabilityLayer, ToolProvenance } from '../../types/content';
import { Section } from '../ui/Section';

interface CapabilitiesProps {
  layers: CapabilityLayer[];
  practiceAreas: string[];
  aiPractice: { title: string; body: string[] };
}

function ProvenanceMark({ provenance }: { provenance: ToolProvenance }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 shrink-0 ${
        provenance === 'professional' ? 'bg-accent-fill' : 'border border-accent bg-accent/10'
      }`}
    />
  );
}

export function Capabilities({ layers, practiceAreas, aiPractice }: CapabilitiesProps) {
  const { id, label } = sectionMeta('capabilities');

  return (
    <Section
      id={id}
      label={label}
      title="Tools, and where I’ve used them"
      description="The same layers as the stack above, in detail. Each tool is marked by where I’ve used it: in professional work, or in my own projects."
    >
      <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-label text-muted">
        <span className="flex items-center gap-2">
          <ProvenanceMark provenance="professional" /> Professional
        </span>
        <span className="flex items-center gap-2">
          <ProvenanceMark provenance="personal" /> Personal projects
        </span>
      </div>

      <ol className="border-t border-rule-strong">
        {layers.map((layer) => (
          <li key={layer.id} className="grid gap-x-6 gap-y-3 border-b border-rule py-6 lg:grid-cols-12 lg:items-baseline">
            <h3 className="lg:col-span-3 text-xl font-medium tracking-tight">
              {layer.name}
            </h3>
            <p className="text-[0.95rem] leading-relaxed text-muted lg:col-span-4">{layer.focus}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:col-span-5">
              {layer.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="flex items-center gap-2 text-[0.95rem] text-ink"
                >
                  <ProvenanceMark provenance={tool.provenance} />
                  {tool.name}
                  {tool.provenance === 'personal' ? <span className="sr-only"> (personal projects)</span> : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-x-6 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-label text-muted">Practice areas</h3>
          <ol className="mt-4 grid border-t border-rule sm:grid-cols-2 sm:gap-x-6">
            {practiceAreas.map((area, position) => (
              <li key={area} className="flex gap-4 border-b border-rule py-3.5">
                <span aria-hidden="true" className="text-label pt-0.5 text-accent">
                  {String(position + 1).padStart(2, '0')}
                </span>
                {area}
              </li>
            ))}
          </ol>
        </div>

        <aside aria-labelledby="ai-practice-heading" className="relative border-l border-rule-strong pl-6 lg:col-span-4 lg:col-start-9">
          <span aria-hidden="true" className="absolute -left-px top-0 h-10 w-px bg-accent-fill" />
          <p className="text-label text-muted">Note on process</p>
          <h3 id="ai-practice-heading" className="mt-2 text-xl font-medium tracking-tight">
            {aiPractice.title}
          </h3>
          {aiPractice.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </aside>
      </div>
    </Section>
  );
}
