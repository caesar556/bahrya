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

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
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
      yPercent: 80,
      opacity: 0,
      stagger: 0.05,
      duration: 0.8,
      ease: "power2.inOut",
    },
    "-=0.4",
  );

  const container = statsContainerRef.current ?? sectionRef.current;
  const stats = Array.from(
    container.querySelectorAll<HTMLDivElement>(".stats-card"),
  );

  let statsTween: gsap.core.Tween | null = null;

  if (stats.length > 0) {
    statsTween = gsap.from(stats, {
      y: 50,
      opacity: 0,
      scale: 0.92,
      stagger: 0.45,
      duration: 0.5,
      ease: "power2.out",
      immediateRender: false,
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        once: true,
      },
    });
  }

  return () => {
    splitTitle.revert();
    tl.kill();
    statsTween?.kill();
  };
};
