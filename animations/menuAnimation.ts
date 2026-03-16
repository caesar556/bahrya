import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface MenuAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  badgeRef: RefObject<HTMLSpanElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  itemsRef: RefObject<HTMLDivElement[]>;
  ctaRef: RefObject<HTMLDivElement | null>;
}

export function menuAnimation({
  sectionRef,
  badgeRef,
  titleRef,
  subtitleRef,
  itemsRef,
  ctaRef,
}: MenuAnimationProps) {
  const section = sectionRef.current;
  if (!section) return;

  gsap.set(
    [badgeRef.current, titleRef.current, subtitleRef.current, ctaRef.current],
    { y: 40, opacity: 0 }
  );
  gsap.set(itemsRef.current, { y: 30, opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      once: true,
    },
  });

  tl.to(badgeRef.current, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
  })
    .to(
      titleRef.current,
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    .to(
      subtitleRef.current,
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.4"
    )
    .to(
      itemsRef.current,
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" },
      "-=0.3"
    )
    .to(
      ctaRef.current,
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
      "-=0.2"
    );

  return () => {
    tl.kill();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}
