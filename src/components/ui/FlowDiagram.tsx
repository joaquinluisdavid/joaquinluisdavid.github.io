import type { CSSProperties } from 'react';
import { useInView } from '../../hooks/useInView';

interface FlowDiagramProps {
  steps: string[];
  label: string;
}

/**
 * Ordered workflow rendered as connected nodes. When it scrolls into view, a signal
 * travels from node to node (CSS only; static under reduced motion).
 */
export function FlowDiagram({ steps, label }: FlowDiagramProps) {
  const { ref, inView } = useInView<HTMLOListElement>('0px 0px -20% 0px');

  return (
    <ol
      ref={ref}
      aria-label={label}
      data-flow=""
      data-visible={inView ? '' : undefined}
      className="flex flex-col gap-0 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3"
    >
      {steps.map((step, index) => (
        <li key={step} className="flex flex-col sm:flex-row sm:items-center" style={{ '--i': index } as CSSProperties}>
          {/* The connector leads into each node, so a wrapped row starts with a continuation, not a dangling end. */}
          {index > 0 ? (
            <span
              aria-hidden="true"
              className="flow-link relative ml-[1.15rem] block h-4 w-px overflow-hidden bg-rule-strong sm:mx-1.5 sm:h-px sm:w-6"
              style={{ '--i': index - 1 } as CSSProperties}
            />
          ) : null}
          <span className="flow-node inline-flex min-h-9 w-fit items-center gap-2 rounded-md border border-rule bg-paper px-3 text-label text-muted">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
