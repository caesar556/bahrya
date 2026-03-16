import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface ContactAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  lottieRef: RefObject<HTMLDivElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
}

export function contactAnimation({
  sectionRef,
  lottieRef,
  cardRef,
}: ContactAnimationProps) {
  const section = sectionRef.current;
  if (!section) return;

  gsap.set(lottieRef.current, { opacity: 0, x: -50 });
  gsap.set(cardRef.current, { opacity: 0, x: 50 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 72%",
      once: true,
    },
  });

  tl.to(lottieRef.current, {
    opacity: 1,
    x: 0,
    duration: 1.0,
    ease: "power3.inOut",
  }).to(
    cardRef.current,
    {
      opacity: 1,
      x: 0,
      duration: 1.0,
      ease: "power3.inOut",
    },
    "-=0.6"
  );

  return () => {
    tl.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}
