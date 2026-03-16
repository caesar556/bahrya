import { HeroAnimationProps } from "@/types/hero";
import gsap from "gsap";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

export const heroAnimation = ({
  imageRef,
  headlineRef,
  headlineSplitRef,
  sublineRef,
  statsRef,
  indicatorRef,
}: HeroAnimationProps) => {
  if (
    !headlineSplitRef.current ||
    !sublineRef.current ||
    !headlineRef.current ||
    !imageRef.current
  )
    return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const splitHeadline = new SplitText(headlineSplitRef.current, {
    type: "words",
  });

  const splitSubline = new SplitText(sublineRef.current, {
    type: "words",
  });

  const cta = gsap.utils.toArray<HTMLDivElement>(".hero-cta");

  const tl = gsap.timeline({
    defaults: {
      ease: "power2.out",
      force3D: true,
    },
  });

  tl.from(imageRef.current, {
    scale: 1.08,
    duration: 1.2,
    ease: "power2.out",
  })

    .from(
      headlineRef.current,
      {
        y: 50,
        opacity: 0,
        duration: 0.7,
      },
      "-=0.8",
    )

    .from(
      splitHeadline.words,
      {
        yPercent: -80,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.5",
    )

    .from(
      cta,
      {
        opacity: 0,
        duration: 0.5,
      },
      "-=0.3",
    )

    .from(
      splitSubline.words,
      {
        yPercent: 60,
        opacity: 0,
        stagger: 0.04,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.4",
    )

    .from(
      statsRef.current,
      {
        y: 16,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
      },
      "-=0.3",
    )

    .from(
      indicatorRef.current,
      {
        opacity: 0,
        y: 8,
        duration: 0.4,
      },
      "-=0.1",
    );

  return () => {
    splitHeadline.revert();
    splitSubline.revert();
  };
};
