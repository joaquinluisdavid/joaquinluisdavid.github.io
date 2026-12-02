import type { ChangelogEntry } from '../../types/content';
import { Reveal } from '../ui/Reveal';

/** Career history presented as release notes, newest first. */
export function Changelog({ entries }: { entries: ChangelogEntry[] }) {
  return (
    <ol className="border-t border-rule-strong">
      {entries.map((entry, index) => (
        <li key={entry.version} className="border-b border-rule">
          <Reveal className="grid gap-x-6 gap-y-4 py-10 lg:grid-cols-12">
            <div className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-2">
              <span className="font-mono text-2xl tracking-tight sm:text-3xl">{entry.version}</span>
              {index === 0 ? (
                <span className="rounded-sm border border-accent/60 px-1.5 py-0.5 text-label text-accent">Latest</span>
              ) : null}
            </div>
            <div className="lg:col-span-9">
              <h4 className="text-xl font-medium tracking-tight sm:text-2xl">{entry.title}</h4>
              <p className="mt-1 text-label text-muted">{entry.scope}</p>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">{entry.summary}</p>
              <ul className="mt-5 grid max-w-4xl gap-x-8 gap-y-2 sm:grid-cols-2">
                {entry.changes.map((change) => (
                  <li key={change} className="grid grid-cols-[auto_1fr] items-start gap-3 text-[0.95rem] leading-snug">
                    <span aria-hidden="true" className="font-mono text-accent">
                      +
                    </span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
