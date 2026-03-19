import { HeroAnimationProps } from "@/types/hero";
import { gsap, SplitText } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion, isMobile } from "@/utils/motion";

export const heroAnimation = (props: HeroAnimationProps) => {
  const {
    imageRef,
    headlineRef,
    headlineSplitRef,
    sublineRef,
    statsRef,
    indicatorRef,
  } = props;

  if (
    !headlineSplitRef.current ||
    !sublineRef.current ||
    !headlineRef.current ||
    !imageRef.current
  )
    return;

  if (isReducedMotion) return;
  const cta = gsap.utils.toArray<HTMLDivElement>(".hero-cta");

  return withAnimationContext(headlineRef, () => {
    let splitHeadline: SplitText | null = null;
    let splitSubline: SplitText | null = null;

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
    });

    tl.from(imageRef.current, {
      scale: 1.3,
      duration: isMobile ? 1.2 : 1.6,
      force3D: true,
    });

    splitHeadline = new SplitText(headlineSplitRef.current!, {
      type: "words",
    });

    splitSubline = new SplitText(sublineRef.current!, {
      type: "words",
    });

    tl.from(
      splitHeadline.words,
      {
        yPercent: -100,
        opacity: 0,
        stagger: isMobile ? 0.04 : 0.07,
        duration: 0.9,
      },
      "+=1.2",
    );
    tl.from(
      headlineRef.current,
      {
        opacity: 0,
        duration: 0.6,
        yPercent: 80,
      },
      "+=0.2",
    );

    tl.from(
      splitSubline.words,
      {
        yPercent: 80,
        opacity: 0,
        stagger: isMobile ? 0.05 : 0.08,
        duration: 0.7,
      },
      "-=0.6",
    );

    tl.from(
      cta,
      {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
      },
      "-=0.4",
    );

    tl.from(
      statsRef.current,
      {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
      },
      "-=0.3",
    );

    tl.from(indicatorRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.5,
    });

    return () => {
      splitHeadline?.revert();
      splitSubline?.revert();
    };
  });
};
