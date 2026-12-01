import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Inline text link with a drawn underline and a nudging arrow. */
export function ArrowLink({ href, children, external = false, download = false, 'aria-label': ariaLabel, className = '' }: ArrowLinkProps) {
  const Glyph = download ? ArrowDownToLine : ArrowUpRight;
  const motion = download ? 'group-hover:translate-y-0.5' : 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5';
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      download={download || undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink ${className}`}
    >
      <span className="link-draw">{children}</span>
      <Glyph
        className={`h-4 w-4 text-muted transition-transform duration-300 ease-out-expo group-hover:text-accent ${motion}`}
        aria-hidden="true"
      />
    </a>
  );
}
