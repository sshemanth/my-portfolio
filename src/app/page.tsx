import { Hero } from "@/components/hero/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { FilterProvider } from "@/components/work/FilterContext";
import { WorkSection } from "@/components/work/WorkSection";

export default function Home() {
  return (
    <main id="main">
      <FilterProvider>
        <Hero />
        <WorkSection />
        <ResearchSection />
        <ArchiveSection />
        <AboutSection />
        <ContactSection />
      </FilterProvider>
    </main>
  );
}
