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
  const splitInstances: SplitText[] = [];
  const triggers: ScrollTrigger[] = [];

  // Title animation
  if (titleRef?.current) {
    const tween = gsap.from(titleRef.current, {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  // Subtitle animation
  if (subtitleRef?.current) {
    const tween = gsap.from(subtitleRef.current, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: subtitleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  // Split text animation
  if (splitRef?.current) {
    const split = new SplitText(splitRef.current, { type: "words,chars" });
    splitInstances.push(split);

    const tween = gsap.from(split.words, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.05,
      duration: 0.8,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: splitRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  // Clean up function
  return () => {
    splitInstances.forEach((s) => s.revert());
    triggers.forEach((t) => t.kill());
  };
}
