import { AboutAnimationProps } from "@/types/about";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const aboutAnimation = ({
  sectionRef,
  imageRef,
  badgeRef,
  headlineRef,
  sublineFirstRef,
  sublineSecondRef,
  valuesRef,
  buttonsRef,
  statsRef,
}: AboutAnimationProps) => {
  if (
    !sectionRef.current ||
    !sublineFirstRef.current ||
    !sublineSecondRef.current
  )
    return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const splitFirst = new SplitText(sublineFirstRef.current, {
    type: "lines",
  });

  const splitSecond = new SplitText(sublineSecondRef.current, {
    type: "lines",
  });

  const tl = gsap.timeline({
    defaults: { ease: "power2.out", force3D: true },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 70%",
      once: true,
    },
  });

  tl.from(imageRef.current, {
    scale: 1.05,
    opacity: 0,
    duration: 0.8,
  })

    .from(
      badgeRef.current,
      {
        y: 30,
        opacity: 0,
        duration: 0.4,
      },
      "-=0.5",
    )

    .from(
      headlineRef.current,
      {
        y: 30,
        opacity: 0,
        duration: 0.6,
      },
      "-=0.3",
    )

    .from(
      splitFirst.lines,
      {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
      },
      "-=0.3",
    )

    .from(
      splitSecond.lines,
      {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
      },
      "-=0.3",
    )

    .from(
      valuesRef.current.filter(Boolean),
      {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
      },
      "-=0.2",
    )

    .from(
      buttonsRef.current,
      {
        y: 16,
        opacity: 0,
        duration: 0.4,
      },
      "-=0.1",
    )

    .from(
      statsRef.current.filter(Boolean),
      {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
      },
      "-=0.1",
    );

  return () => {
    splitFirst.revert();
    splitSecond.revert();
    tl.scrollTrigger?.kill();
  };
};
