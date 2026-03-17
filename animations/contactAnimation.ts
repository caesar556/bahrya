import { ContactAnimationProps } from "@/types/contact";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function contactAnimation({
  sectionRef,
  lottieRef,
  cardRef,
}: ContactAnimationProps) {
  if (!sectionRef.current || !lottieRef.current || !cardRef.current) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  gsap.set(lottieRef.current, {
    opacity: 0,
    y: 30,
    willChange: "transform, opacity",
  });

  gsap.set(cardRef.current, {
    opacity: 0,
    y: 30,
    willChange: "transform, opacity",
  });

  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top center",
      once: true,
    },
  });

  tl.to(lottieRef.current, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    onComplete: () => {
      if (lottieRef.current) lottieRef.current.style.willChange = "auto";
    },
  }).to(
    cardRef.current,
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      onComplete: () => {
        if (cardRef.current) cardRef.current.style.willChange = "auto";
      },
    },
    "-=0.5",
  );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
