import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  'aria-label'?: string;
}

const variants: Record<Variant, string> = {
  // The only solid cobalt surface on the page; used once per view at most.
  primary: 'bg-accent-fill text-on-accent shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:brightness-110',
  secondary: 'border border-rule-strong text-ink hover:border-ink',
};

export function ButtonLink({ href, children, variant = 'primary', 'aria-label': ariaLabel }: ButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-[filter,border-color] duration-200 sm:justify-start ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
