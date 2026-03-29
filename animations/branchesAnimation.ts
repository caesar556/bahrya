import { BranchesAnimationProps } from "@/types/branches";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion, isMobile } from "@/utils/motion";

export const branchesAnimation = (props: BranchesAnimationProps) => {
  const { sectionRef, headerRef, titleRef, statsContainerRef } = props;

  if (!sectionRef.current || !titleRef.current) return;
  if (isReducedMotion) return;

  return withAnimationContext(sectionRef, () => {
    let splitTitle: SplitText | null = null;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        splitTitle = new SplitText(titleRef.current!, {
          type: "words",
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
        });

        const container = statsContainerRef?.current ?? sectionRef.current;
        const stats = container
          ? gsap.utils.toArray<HTMLDivElement>(
              container.querySelectorAll(".stats-card"),
            )
          : [];

        tl.from(headerRef.current, {
          x: 40,
          opacity: 0,
          duration: 0.6,
        })

          .from(
            splitTitle.words,
            {
              yPercent: 80,
              opacity: 0,
              stagger: isMobile ? 0.04 : 0.06,
              duration: 1,
            },
            "-=0.3",
          )

          .from(
            stats,
            {
              x: 40,
              opacity: 0,
              stagger: 0.1,
              duration: 0.9,
            },
            "+=0.2",
          );
      },
    });

    return () => {
      splitTitle?.revert();
    };
  });
};
