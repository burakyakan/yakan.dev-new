import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

function Home() {
  return (
    
    <div className="mx-auto max-w-4xl space-y-24 px-6 py-16 sm:py-24">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>

  );
}

export default Home
