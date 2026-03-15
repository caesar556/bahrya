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

  const splitTitle = new SplitText(titleRef.current, {
    type: "words",
  });
  const stats = gsap.utils.toArray<HTMLDivElement>(
    ".stats-card",
    statsContainerRef.current ?? sectionRef.current,
  );
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 70%",
      once: true,
    },
  });

  tl.from(headerRef.current, {
    y: 50,
    opacity: 0,
    duration: 0.7,
  })

    .from(
      splitTitle.words,
      {
        yPercent: 80,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.4",
    )

    .from(
      stats,
      {
        y: 40,
        opacity: 0,
        scale: 0.96,
        stagger: 0.12,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.4",
    );

  return () => {
    splitTitle.revert();
    tl.scrollTrigger?.kill();
  };
};
