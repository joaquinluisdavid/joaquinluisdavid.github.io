import { About } from './components/sections/About';
import { Capabilities } from './components/sections/Capabilities';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Footer } from './components/sections/Footer';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { Work } from './components/sections/Work';
import { aiPractice, capabilityLayers, practiceAreas } from './data/capabilities';
import { bellini, caseStudies, changelog, roles } from './data/experience';
import { aboutParagraphs, credentials, cvFileName, keyFacts, profile } from './data/profile';
import { brandProjects, featuredProjects } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { assetUrl } from './lib/media';

const cvUrl = assetUrl(cvFileName);
const cvViewUrl = assetUrl('cv.html');

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-5 focus:py-2.5 focus:text-on-ink"
      >
        Skip to content
      </a>
      <Header name={profile.name} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero profile={profile} cvUrl={cvViewUrl} />
        <About paragraphs={aboutParagraphs} keyFacts={keyFacts} credentials={credentials} cvUrl={cvViewUrl} cvDownloadUrl={cvUrl} />
        <Work featured={featuredProjects} brand={brandProjects} />
        <Experience roles={roles} product={bellini} caseStudies={caseStudies} changelog={changelog} />
        <Capabilities layers={capabilityLayers} practiceAreas={practiceAreas} aiPractice={aiPractice} />
        <Contact profile={profile} cvUrl={cvViewUrl} cvDownloadUrl={cvUrl} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}
