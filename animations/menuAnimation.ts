import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface MenuAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  overlineRef: RefObject<HTMLSpanElement | null>;
  headlineRef: RefObject<HTMLDivElement | null>;
  subRef: RefObject<HTMLParagraphElement | null>;
  dividerRef: RefObject<HTMLDivElement | null>;
  imageRef: RefObject<HTMLDivElement | null>;
  pillarsRef: RefObject<HTMLDivElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
}

export function menuAnimation({
  sectionRef,
  overlineRef,
  headlineRef,
  subRef,
  dividerRef,
  imageRef,
  pillarsRef,
  ctaRef,
}: MenuAnimationProps) {
  const section = sectionRef.current;
  if (!section) return;

  gsap.set([overlineRef.current, dividerRef.current, ctaRef.current], {
    opacity: 0,
    y: 30,
  });
  gsap.set(headlineRef.current, { opacity: 0, y: 50 });
  gsap.set(subRef.current, { opacity: 0, y: 25 });
  gsap.set(imageRef.current, { opacity: 0, scale: 0.97, y: 30 });
  gsap.set(pillarsRef.current, { opacity: 0, y: 40 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 70%",
      once: true,
    },
  });

  tl.to(overlineRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
    .to(headlineRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.3")
    .to(subRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.5")
    .to(dividerRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
    .to(imageRef.current, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "power2.out" }, "-=0.2")
    .to(pillarsRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")
    .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.4");

  return () => {
    tl.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}
