import AboutSection from "@/components/Landing/AboutSection";
import BranchesSection from "@/components/Landing/BranchesSection";
import ContactSection from "@/components/Landing/ContactSection";
import GallerySection from "@/components/Landing/GallerySection";
import HeroSection from "@/components/Landing/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <BranchesSection />
      <GallerySection />
      <ContactSection />
    </main>
  );
}
