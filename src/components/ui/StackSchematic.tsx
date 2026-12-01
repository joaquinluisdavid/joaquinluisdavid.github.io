import type { CapabilityLayer } from '../../types/content';

interface StackSchematicProps {
  layers: CapabilityLayer[];
  /** Cross-cutting layer drawn as a rail beside the stack. */
  rail: CapabilityLayer;
}

function professionalTools(layer: CapabilityLayer, limit: number) {
  return layer.tools
    .filter((tool) => tool.provenance === 'professional')
    .slice(0, limit)
    .map((tool) => tool.name);
}

/**
 * Hero figure: the product layers I work across, top to bottom, with testing as a rail
 * spanning all of them. Content is a plain ordered list; the spine and signal are decorative.
 */
export function StackSchematic({ layers, rail }: StackSchematicProps) {
  return (
    <figure aria-labelledby="stack-schematic-caption">
      <figcaption id="stack-schematic-caption" className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-label text-muted">
        <span>
          Where I work in the stack
        </span>
        <span aria-hidden="true">Professional tools</span>
      </figcaption>

      <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] gap-2">
        <div className="relative min-w-0 self-start pl-7">
          <span aria-hidden="true" className="schematic-spine bottom-[2.1rem] left-[0.6875rem] top-[2.1rem]" />
          <ol className="space-y-2">
            {layers.map((layer) => (
              <li key={layer.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.3125rem] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-rule-strong bg-paper"
                />
                <div className="flex items-baseline gap-4 rounded-md border border-rule bg-raised/70 px-4 py-3.5 transition-colors hover:border-rule-strong">
                  <div className="min-w-0">
                    <p className="text-[0.95rem] font-medium tracking-tight">{layer.name}</p>
                    <p className="mt-0.5 truncate text-label text-muted">{professionalTools(layer, 3).join(' · ')}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center justify-center rounded-md border border-dashed border-rule-strong bg-sunken/60 py-4">
          <p className="rotate-180 text-label text-muted [writing-mode:vertical-rl]">
            {rail.name} — {professionalTools(rail, 4).join(' · ')}
          </p>
        </div>
      </div>
    </figure>
  );
}
