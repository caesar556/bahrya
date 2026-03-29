import { GallerySectionAnimationProps } from "@/types/slider";
import { gsap, ScrollTrigger } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion } from "@/utils/motion";

export function gallerySectionAnimation({
  sectionRef,
  carouselRef,
}: GallerySectionAnimationProps) {
  if (!sectionRef.current || !carouselRef.current) return;
  if (isReducedMotion) return;

  return withAnimationContext(sectionRef, () => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        gsap.from(carouselRef.current, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.inOut",
          force3D: true,
        });
      },
    });
  });
}
