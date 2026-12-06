
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/hero/AboutSection";
import {FeaturedProjects} from "@/components/hero/FeaturedProjects";
import ServicesSection from "@/components/hero/ServicesSection";
import TestimonialsSection from "@/components/hero/TestimonialsSection";
import ContactSection from "@/components/hero/ContactSection";


export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FeaturedProjects/>
      <ServicesSection/>
      <TestimonialsSection/>
      <ContactSection/>
      
    </main>
  );
}
