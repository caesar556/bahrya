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

        gsap.set(headerRef.current, { opacity: 0, x: -40 });
        gsap.set(splitTitle.words, {
          opacity: 0,
          yPercent: 80,
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.in" },
        });

        const container = statsContainerRef?.current ?? sectionRef.current;
        const stats = container
          ? gsap.utils.toArray<HTMLDivElement>(
              container.querySelectorAll(".stats-card"),
            )
          : [];

        tl.to(headerRef.current, {
          x: 0,
          opacity: 1,
          duration: 0.9,
        })

          .to(
            splitTitle.words,
            {
              yPercent: 0,
              opacity: 1,
              stagger: isMobile ? 0.04 : 0.06,
              duration: 0.7,
            },
            "+=0.1",
          )

          .from(
            stats,
            {
              x: 40,
              opacity: 0,
              stagger: 0.1,
              duration: 0.8,
            },
            "+=0.1",
          );
      },
    });

    return () => {
      splitTitle?.revert();
    };
  });
};
