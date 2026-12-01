import type { CSSProperties } from 'react';
import { assetUrl } from '../../lib/media';

/** The JLD monogram, painted in `currentColor` through a CSS mask so it follows the theme. */
export function Mark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mark inline-block shrink-0 ${className}`}
      style={{ '--mark-url': `url("${assetUrl('media/jld-mark.png')}")` } as CSSProperties}
    />
  );
}
