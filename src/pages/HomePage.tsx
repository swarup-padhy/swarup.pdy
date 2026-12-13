import { GridSection } from '../components/layout/GridSection';
import { HatchedDivider } from '../components/layout/HatchedDivider';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { MetadataBar } from '../components/sections/MetadataBar';
import { ProfileHero } from '../components/sections/ProfileHero';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SignatureBanner } from '../components/sections/SignatureBanner';

export function HomePage() {
  return (
    <>
      {/* Architectural Whitespace Rail */}
      <GridSection as="div" innerClassName="h-16 md:h-24" />

      {/* Chapter 1 — Identity */}
      <ProfileHero />
      <HatchedDivider label="32px" />
      <MetadataBar />
      <HatchedDivider size="lg" />

      {/* Chapter 2 — Projects */}
      <ProjectsSection />
      <HatchedDivider size="lg" />

      {/* Chapter 3 — Experience & sign-off */}
      <ExperienceSection />
      <HatchedDivider />

      <SignatureBanner />
      <HatchedDivider />
    </>
  );
}
