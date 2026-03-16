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
      x: -50, // أقل حركة أفقية
      opacity: 0,
      duration: 1.8, // أطول مدة
      ease: "power1.out", // smooth easing
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%", // يبدأ شوية بعد الظهور
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  if (subtitleRef?.current) {
    const tween = gsap.from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1.4,
      delay: 0.2,
      ease: "power1.out",
      scrollTrigger: {
        trigger: subtitleRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
    triggers.push(tween.scrollTrigger!);
  }

  if (splitRef?.current) {
    const split = new SplitText(splitRef.current, { type: "words" });
    splitInstances.push(split);

    const tween = gsap.from(split.words, {
      yPercent: 50, 
      opacity: 0,
      stagger: 0.1, 
      duration: 1.8,
      ease: "power1.out",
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
