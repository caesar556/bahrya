import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface GallerySlideAnimationProps {
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  descRef: RefObject<HTMLParagraphElement | null>;
}

interface GallerySectionAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  carouselRef: RefObject<HTMLDivElement | null>;
}

export function gallerySlideAnimation({
  subtitleRef,
  titleRef,
  descRef,
}: GallerySlideAnimationProps) {
  gsap.set(subtitleRef.current, { opacity: 0, x: 20 });
  gsap.set(titleRef.current, { opacity: 0, y: 40 });
  gsap.set(descRef.current, { opacity: 0, y: 25 });

  const tl = gsap.timeline();

  tl.to(subtitleRef.current, { opacity: 1, x: 0, duration: 0.6, ease: "power3.inOut" })
    .to(titleRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.inOut" }, "-=0.3")
    .to(descRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4");

  return () => {
    tl.kill();
  };
}

export function gallerySectionAnimation({
  sectionRef,
  carouselRef,
}: GallerySectionAnimationProps) {
  const section = sectionRef.current;
  if (!section) return;

  gsap.set(carouselRef.current, { opacity: 0, y: 50, scale: 0.98 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 78%",
      once: true,
    },
  });

  tl.to(carouselRef.current, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.1,
    ease: "expo.out",
  });

  return () => {
    tl.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}
