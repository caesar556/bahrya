import { MenuAnimationProps } from "@/types/menu";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  gsap.set(overlineRef.current, { opacity: 0, x: 20 });
  gsap.set(headlineRef.current, { opacity: 0, y: 40 });
  gsap.set(subRef.current, { opacity: 0, x: 40 });
  gsap.set(frameRef.current, {
    opacity: 0,
    y: 40,
    scale: 0.97,
    willChange: "transform, opacity",
  });
  gsap.set(pillarsRef.current, { opacity: 0, y: 24 });
  gsap.set(ctaRef.current, { opacity: 0, y: 20 });

  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 72%",
      once: true,
    },
  });

  tl.to(overlineRef.current, { opacity: 1, x: 0, duration: 0.5 })

    .to(
      headlineRef.current,
      { opacity: 1, y: 0, duration: 0.7 },
      "-=0.3",
    )

    .to(
      subRef.current,
      { opacity: 1, x: 0, duration: 0.6 },
      "-=0.4",
    )

    .to(
      frameRef.current,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "expo.out",
        onComplete: () => {
          if (frameRef.current) {
            frameRef.current.style.willChange = "auto";
          }
        },
      },
      "-=0.3",
    )

    .to(
      pillarsRef.current,
      { opacity: 1, y: 0, duration: 0.7 },
      "-=0.7",
    )

    .to(
      ctaRef.current,
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.4",
    );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
