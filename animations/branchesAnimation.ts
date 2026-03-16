import { BranchesAnimationProps } from "@/types/branches";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const branchesAnimation = ({
  sectionRef,
  headerRef,
  titleRef,
  statsContainerRef,
}: BranchesAnimationProps) => {
  if (!sectionRef.current || !titleRef.current) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const ctx = gsap.context(() => {
    const splitTitle = new SplitText(titleRef.current!, {
      type: "words",
    });

    const tl = gsap.timeline({
      defaults: { ease: "power2.out", force3D: true },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        once: true,
      },
    });

    tl.from(headerRef.current, {
      x: 40,
      opacity: 0,
      duration: 0.6,
    }).from(
      splitTitle.words,
      {
        y: 50,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
      },
      "-=0.3",
    );

    const container = statsContainerRef?.current ?? sectionRef.current;

    if (!container) return;

    const stats = gsap.utils.toArray<HTMLDivElement>(
      container.querySelectorAll(".stats-card"),
    );

    if (stats.length) {
      gsap.from(stats, {
        x: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          once: true,
        },
      });
    }

    return () => {
      splitTitle.revert();
    };
  }, sectionRef);

  return () => ctx.revert();
};
