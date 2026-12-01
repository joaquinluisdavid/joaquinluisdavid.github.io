import type { ProjectLinks as Links } from '../../types/content';
import { ArrowLink } from '../ui/ArrowLink';

interface ProjectLinksProps {
  name: string;
  links: Links;
  /** Omit the live link when the surrounding layout already offers one. */
  includeLive?: boolean;
  /** One link per line, for narrow columns. */
  stacked?: boolean;
}

export function ProjectLinks({ name, links, includeLive = true, stacked = false }: ProjectLinksProps) {
  return (
    <ul className={stacked ? 'flex flex-wrap gap-x-6 lg:flex-col lg:items-start' : 'flex flex-wrap gap-x-6'}>
      {includeLive && links.live ? (
        <li>
          <ArrowLink href={links.live} external aria-label={`Visit ${name} live site`}>
            Live site
          </ArrowLink>
        </li>
      ) : null}
      {links.demo ? (
        <li>
          <ArrowLink href={links.demo} external aria-label={`${name} demo walkthrough`}>
            Demo walkthrough
          </ArrowLink>
        </li>
      ) : null}
      {links.source ? (
        <li>
          <ArrowLink href={links.source} external aria-label={`View ${name} source code`}>
            Source code
          </ArrowLink>
        </li>
      ) : null}
    </ul>
  );
}
