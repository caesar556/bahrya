import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

type AnimateTextProps = {
  titleRef?: React.RefObject<HTMLHeadingElement | null>;
  subtitleRef?: React.RefObject<HTMLSpanElement | null>;
  splitRef?: React.RefObject<HTMLParagraphElement | null>;
};

export function animateText({
  titleRef,
  subtitleRef,
  splitRef,
}: AnimateTextProps) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return () => {};
  }

  const splitInstances: SplitText[] = [];
  const triggers: ScrollTrigger[] = [];

  if (titleRef?.current) {
    const tween = gsap.from(titleRef.current, {
      x: -30,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      force3D: true,
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  if (subtitleRef?.current) {
    const tween = gsap.from(subtitleRef.current, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      delay: 0.1,
      ease: "power2.out",
      force3D: true,
      scrollTrigger: {
        trigger: subtitleRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  if (splitRef?.current) {
    const split = new SplitText(splitRef.current, { type: "lines" });
    splitInstances.push(split);

    const tween = gsap.from(split.lines, {
      y: 20,
      opacity: 0,
      stagger: 0.07,
      duration: 0.7,
      ease: "power2.out",
      force3D: true,
      scrollTrigger: {
        trigger: splitRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  return () => {
    splitInstances.forEach((s) => s.revert());
    triggers.forEach((t) => t.kill());
  };
}
