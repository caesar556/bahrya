import { Suspense } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/Landing/HeroSection";
import JsonLd from "@/components/JsonLd";

const AboutSection = dynamic(
  () => import("@/components/Landing/AboutSection"),
  { ssr: true },
);

const GallerySection = dynamic(
  () => import("@/components/Landing/GallerySection"),
  { ssr: true },
);

const BranchesSection = dynamic(
  () => import("@/components/Landing/BranchesSection"),
  { ssr: true },
);

const MenuSection = dynamic(
  () => import("@/components/Landing/MenuSection"),
  { ssr: true },
);

const ContactSection = dynamic(
  () => import("@/components/Landing/ContactSection"),
  { ssr: true },
);

export default function Home() {
  return (
    <main>
      <JsonLd />
      <HeroSection />
      <Suspense fallback={null}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={null}>
        <GallerySection />
      </Suspense>
      <Suspense fallback={null}>
        <BranchesSection />
      </Suspense>
      <Suspense fallback={null}>
        <MenuSection />
      </Suspense>
      <Suspense fallback={null}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
