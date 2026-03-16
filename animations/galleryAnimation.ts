import {
  GallerySectionAnimationProps,
  GallerySlideAnimationProps,
} from "@/types/slider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

export function gallerySlideAnimation({
  subtitleRef,
  titleRef,
  descRef,
}: GallerySlideAnimationProps) {
  if (!subtitleRef.current || !titleRef.current || !descRef.current) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const tl = gsap.timeline({
    defaults: { ease: "power2.out", force3D: true },
  });

  tl.from(subtitleRef.current, {
    y: 16,
    opacity: 0,
    duration: 0.6,
  })

    .from(
      titleRef.current,
      {
        y: 24,
        opacity: 0,
        duration: 0.7,
      },
      "-=0.4",
    )

    .from(
      descRef.current,
      {
        y: 16,
        opacity: 0,
        duration: 0.6,
      },
      "-=0.4",
    );

  return () => {
    tl.kill();
  };
}

export function gallerySectionAnimation({
  sectionRef,
  carouselRef,
}: GallerySectionAnimationProps) {
  if (!sectionRef.current || !carouselRef.current) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
    },
  });

  tl.from(carouselRef.current, {
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: "power2.out",
    force3D: true,
  });

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
