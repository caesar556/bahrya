import gsap from "gsap";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

type HeroAnimationProps = {
  imageRef: React.RefObject<HTMLDivElement | null>;
  headlineRef: React.RefObject<HTMLHeadingElement | null>;
  headlineSplitRef: React.RefObject<HTMLSpanElement | null>;
  sublineRef: React.RefObject<HTMLParagraphElement | null>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  indicatorRef: React.RefObject<HTMLDivElement | null>;
};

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

  // split headline
  const splitHeadline = new SplitText(headlineSplitRef.current, {
    type: "words",
  });

  // split subline
  const splitSubline = new SplitText(sublineRef.current, {
    type: "words",
  });

  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  tl.from(imageRef.current, {
    scale: 1.4,
    duration: 1.8,
    ease: "power2.out",
  })

    .from(
      headlineRef.current,
      {
        y: 120,
        opacity: 0,
        duration: 0.9,
      },
      "-=1.2",
    )

    .from(
      splitHeadline.words,
      {
        yPercent: -120,
        opacity: 0,
        stagger: 0.06,
        duration: 0.9,
        ease: "power4.inOut",
      },
      "-=0.6",
    )

    .from(
      splitSubline.words,
      {
        yPercent: 80,
        opacity: 0,
        stagger: 0.09,
        duration: 0.7,
        ease: "power2.inOut",
      },
      "-=0.5",
    )

    .from(
      statsRef.current,
      {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
      },
      "-=0.4",
    )

    .from(
      indicatorRef.current,
      {
        opacity: 0,
        y: 10,
        duration: 0.5,
      },
      "-=0.2",
    );

  return () => {
    splitHeadline.revert();
    splitSubline.revert();
  };
};
