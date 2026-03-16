import AboutSection from "@/components/Landing/AboutSection";
import BranchesSection from "@/components/Landing/BranchesSection";
import ContactSection from "@/components/Landing/ContactSection";
import GallerySection from "@/components/Landing/GallerySection";
import HeroSection from "@/components/Landing/HeroSection";
import MenuSection from "@/components/Landing/MenuSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <BranchesSection />
      <MenuSection />
      <ContactSection />
    </main>
  );
}
