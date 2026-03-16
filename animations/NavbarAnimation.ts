import { NavbarRefs } from "@/types/NavBar";
import { gsap } from "gsap";

export const navbarAnimation = ({
  header,
  logo,
  links,
  mobileBtn,
}: NavbarRefs) => {
  if (!header) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power2.out",
        force3D: true,
      },
    });

    tl.from(header, {
      y: -60,
      opacity: 0,
      duration: 0.6,
    });

    if (logo) {
      tl.from(
        logo,
        {
          scale: 0.9,
          opacity: 0,
          duration: 0.4,
        },
        "-=0.2",
      );
    }

    if (links) {
      tl.from(
        links.children,
        {
          x: -30,
          opacity: 0,
          stagger: 0.06,
          duration: 0.4,
        },
        "-=0.2",
      );
    }

    if (mobileBtn) {
      tl.from(
        mobileBtn,
        {
          scale: 0.85,
          opacity: 0,
          duration: 0.3,
        },
        "-=0.3",
      );
    }
  }, header);

  return () => ctx.revert();
};
