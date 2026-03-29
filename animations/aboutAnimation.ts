import { AboutAnimationProps } from "@/types/about";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion, isMobile } from "@/utils/motion";

export const aboutAnimation = (props: AboutAnimationProps) => {
  const {
    sectionRef,
    imageRef,
    headlineRef,
    sublineFirstRef,
    sublineSecondRef,
    badgeRef,
    valuesRef,
    buttonsRef,
    statsRef,
  } = props;

  if (!sectionRef.current) return;
  if (isReducedMotion) return;

  return withAnimationContext(sectionRef, () => {
    let splitFirst: SplitText | null = null;
    let splitSecond: SplitText | null = null;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        splitFirst = new SplitText(sublineFirstRef.current!, {
          type: "words",
        });

        splitSecond = new SplitText(sublineSecondRef.current!, {
          type: "lines",
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
        });

        tl.from(imageRef.current, {
          scale: 1.2,
          opacity: 0,
          duration: 1.2,
          force3D: true,
        })
          .from(
            badgeRef.current,
            {
              y: 30,
              opacity: 0,
            },
            "-=0.4",
          )

          .from(headlineRef.current, { yPercent: 80, opacity: 0 }, "+=0.2")

          .from(
            splitFirst.words,
            {
              yPercent: 60,
              opacity: 0,
              duration: 1.1,
              stagger: isMobile ? 0.03 : 0.06,
            },
            "-=0.4",
          )
          .from(
            splitSecond.lines,
            {
              yPercent: 80,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.3",
          )

          .from(
            valuesRef.current.filter(Boolean),
            {
              yPercent: 80,
              opacity: 0,
              stagger: 0.1,
            },
            "+=0.2",
          )

          .from(
            buttonsRef.current,
            {
              y: 20,
              opacity: 0,
            },
            "-=0.3",
          )
          .from(
            statsRef.current.filter(Boolean),
            {
              y: 30,
              opacity: 0,
              stagger: 0.12,
              duration: 0.6,
            },
            "+=0.6",
          );
      },
    });

    return () => {
      splitFirst?.revert();
      splitSecond?.revert();
    };
  });
};
