import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type CopyState = 'idle' | 'copied' | 'failed';

interface CopyButtonProps {
  value: string;
  label: string;
  /** What was copied, used in the screen-reader announcement, e.g. "Email address". */
  subject?: string;
}

export function CopyButton({ value, label, subject = 'Text' }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timeout = window.setTimeout(() => setState('idle'), 2400);
    return () => window.clearTimeout(timeout);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  const Glyph = state === 'copied' ? Check : state === 'failed' ? X : Copy;
  const messages: Record<CopyState, string> = {
    idle: '',
    copied: `${subject} copied to clipboard`,
    failed: `Copy failed. Select the ${subject.toLowerCase()} to copy it manually.`,
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-rule-strong px-5 text-sm font-medium transition-colors hover:border-ink sm:justify-start"
      >
        <Glyph className={`h-4 w-4 ${state === 'copied' ? 'text-accent' : ''}`} aria-hidden="true" />
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : label}
      </button>
      <span role="status" className="sr-only">
        {messages[state]}
      </span>
    </>
  );
}
