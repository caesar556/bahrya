import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface MenuAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  overlineRef: RefObject<HTMLSpanElement | null>;
  headlineRef: RefObject<HTMLDivElement | null>;
  subRef: RefObject<HTMLParagraphElement | null>;
  frameRef: RefObject<HTMLDivElement | null>;
  pillarsRef: RefObject<HTMLDivElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
}

export function menuAnimation({
  sectionRef,
  overlineRef,
  headlineRef,
  subRef,
  frameRef,
  pillarsRef,
  ctaRef,
}: MenuAnimationProps) {
  if (!sectionRef.current) return;

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 72%",
      once: true,
    },
  });

  // Initial states
  gsap.set(overlineRef.current, { opacity: 0, x: 30 });
  gsap.set(headlineRef.current, { opacity: 0, y: 80 });
  gsap.set(subRef.current, { opacity: 0, y: 50 });

  gsap.set(frameRef.current, {
    opacity: 0,
    y: 60,
    scale: 0.92,
    filter: "blur(14px)",
    willChange: "transform, opacity, filter",
  });

  gsap.set(pillarsRef.current, { opacity: 0, y: 40 });
  gsap.set(ctaRef.current, { opacity: 0, y: 30 });

  tl.to(overlineRef.current, {
    opacity: 1,
    x: 0,
    duration: 0.7,
  })

    .to(
      headlineRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
      },
      "-=0.35",
    )

    .to(
      subRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      },
      "-=0.6",
    )

    // Image frame reveal (modern effect)
    .to(
      frameRef.current,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.6,
        ease: "expo.out",
      },
      "+=0.3",
    )

    .to(
      pillarsRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
      },
      "-=0.9",
    )

    .to(
      ctaRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
      },
      "-=0.5",
    );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
