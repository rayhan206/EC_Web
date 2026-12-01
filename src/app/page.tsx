import { AboutSection } from "@/components/home/about-section";
import { EventsSection } from "@/components/home/events-section";
import { GallerySection } from "@/components/home/gallery-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProgramsSection } from "@/components/home/programs-section";
import { SpeakersSection } from "@/components/home/speakers-section";
import { SupportStrip } from "@/components/home/support-strip";
import { TeamPreview } from "@/components/home/team-preview";
import { VisionSection } from "@/components/home/vision-section";

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <VisionSection />
        <ProgramsSection />
        <EventsSection />
        <SpeakersSection />
        <GallerySection />
        <TeamPreview />
        <SupportStrip />
      </main>
    </>
  );
}
