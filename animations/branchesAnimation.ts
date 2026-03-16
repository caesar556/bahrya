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

  const ctx = gsap.context(() => {
    const splitTitle = new SplitText(titleRef.current!, {
      type: "words",
    });

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        once: true,
      },
    });

    tl.from(headerRef.current, {
      x: 120,
      opacity: 0,
      duration: 0.7,
    }).from(
      splitTitle.words,
      {
        y: 180,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power2.inOut",
      },
      "-=0.4",
    );

    const container = statsContainerRef?.current ?? sectionRef.current;

    if (!container) return;

    const stats = gsap.utils.toArray<HTMLDivElement>(
      container.querySelectorAll(".stats-card"),
    );

    if (stats.length) {
      gsap.from(stats, {
        x: 300,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.inOut",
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
