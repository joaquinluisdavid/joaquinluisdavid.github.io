import type { ReactNode } from 'react';

interface FrameProps {
  /** Shown in the bar: a live URL's host, or a short descriptor when there is no public site. */
  label: string;
  /** Right-hand annotation, such as a figure number. */
  annotation?: string;
  children: ReactNode;
  className?: string;
}

/** Minimal application window for screenshots: a hairline bar with real metadata, no decorative chrome. */
export function Frame({ label, annotation, children, className = '' }: FrameProps) {
  return (
    <div className={`overflow-hidden rounded-lg border border-rule-strong bg-raised shadow-[0_1px_0_var(--color-rule),0_24px_48px_-32px_rgb(8_13_24/0.45)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-rule bg-sunken px-3.5 py-2.5 text-label text-muted">
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {annotation ? <span className="shrink-0">{annotation}</span> : null}
      </div>
      {children}
    </div>
  );
}
