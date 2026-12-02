import { ArrowDown } from 'lucide-react';
import { useLocalTime } from '../../hooks/useLocalTime';
import type { Profile } from '../../types/content';
import { ArrowLink } from '../ui/ArrowLink';
import { ButtonLink } from '../ui/ButtonLink';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface HeroProps {
  profile: Profile;
  cvUrl: string;
}

export function Hero({ profile, cvUrl }: HeroProps) {
  const { time, dateTime } = useLocalTime(profile.timeZone);

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative">
      <Container className="relative">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-rule py-4 text-label text-muted">
          <p className="flex items-center gap-2.5 text-ink">
            <span className="status-dot" data-live="" aria-hidden="true" />
            {profile.availability}
          </p>
          <p className="flex flex-wrap gap-x-3">
            <span>{profile.location}</span>
            <span aria-hidden="true" className="text-rule-strong">
              /
            </span>
            <span>
              <time dateTime={dateTime} aria-label={`Local time ${time}`}>{time}</time> {profile.timeZoneLabel}
            </span>
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:pb-16 lg:pt-20">
          <div className="order-2 min-w-0">
            <p className="text-label text-muted">{profile.role}</p>
            <h1 id="hero-heading" className="mt-3 max-w-[13ch] text-display-xl sm:mt-4">
              {profile.name}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{profile.intro}</p>

            <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <ButtonLink href="#work">
                View my work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#experience" variant="secondary">
                Read my experience
              </ButtonLink>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6">
              <ArrowLink href={cvUrl} external aria-label="View CV (PDF)">
                View CV
              </ArrowLink>
              <ArrowLink href={profile.github} external aria-label="GitHub profile">
                GitHub
              </ArrowLink>
              <ArrowLink href={profile.linkedin} external aria-label="LinkedIn profile">
                LinkedIn
              </ArrowLink>
              <ArrowLink href={profile.facebook} external aria-label="Facebook profile">
                Facebook
              </ArrowLink>
            </div>
          </div>

          <div className="order-1 min-w-0">
            <figure className="relative mx-auto w-full max-w-[18rem] lg:max-w-[20rem]">
              <span
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-full w-full rounded-lg border border-accent/40"
              />
              <div className="relative rounded-lg border border-rule-strong bg-raised p-2 shadow-[0_1px_0_var(--color-rule),0_24px_48px_-32px_rgb(8_13_24/0.55)]">
                <div className="overflow-hidden rounded-md">
                  <ResponsiveImage
                    image={profile.portrait}
                    sizes="(min-width: 1024px) 320px, 288px"
                    priority
                    className="aspect-[4/5] w-full object-cover object-[center_30%]"
                  />
                </div>
              </div>
            </figure>
          </div>
        </div>

      </Container>
    </section>
  );
}
