import { NavbarRefs } from "@/types/NavBar";
import { gsap } from "gsap";

export const navbarAnimation = ({
  header,
  logo,
  links,
  mobileBtn,
}: NavbarRefs) => {
  if (!header) return;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(header, {
      y: -80,
      opacity: 0,
      duration: 0.7,
    });

    if (logo) {
      tl.from(
        logo,
        {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
        },
        "-=0.8",
      );
    }

    if (links) {
      tl.from(
        links.children,
        {
          x: -120,
          opacity: 0,
          stagger: 0.1,
          duration: 0.4,
        },
        "-=0.6",
      );
    }

    if (mobileBtn) {
      tl.from(
        mobileBtn,
        {
          scale: 0.7,
          opacity: 0,
          duration: 0.4,
        },
        "-=0.6",
      );
    }
  }, header);

  return () => ctx.revert();
};
