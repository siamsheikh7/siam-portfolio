
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/hero/AboutSection";
import {FeaturedProjects} from "@/components/hero/FeaturedProjects";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FeaturedProjects/>
    </main>
  );
}
