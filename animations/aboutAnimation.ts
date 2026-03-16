import { AboutAnimationProps } from "@/types/about";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const aboutAnimation = ({
  sectionRef,
  imageRef,
  badgeRef,
  headlineRef,
  sublineFirstRef,
  sublineSecondRef,
  valuesRef,
  buttonsRef,
  statsRef,
}: AboutAnimationProps) => {
  if (
    !sectionRef.current ||
    !sublineFirstRef.current ||
    !sublineSecondRef.current
  )
    return;

  const splitFirst = new SplitText(sublineFirstRef.current, {
    type: "words",
  });

  const splitSecond = new SplitText(sublineSecondRef.current, {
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

  tl.from(imageRef.current, {
    scale: 1.2,
    opacity: 0,
    duration: 1.2,
  })

    .from(
      badgeRef.current,
      {
        y: 80,
        opacity: 0,
        duration: 0.5,
      },
      "-=0.7",
    )

    .from(
      headlineRef.current,
      {
        y: 40,
        opacity: 0,
        duration: 0.8,
      },
      "-=0.5",
    )

    .from(
      splitFirst.words,
      {
        yPercent: 80,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.inOut",
      },
      "-=0.4",
    )

    .from(
      splitSecond.words,
      {
        yPercent: 80,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.inOut",
      },
      "-=0.4",
    )

    .from(
      valuesRef.current.filter(Boolean),
      {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
      },
      "-=0.3",
    )

    .from(
      buttonsRef.current,
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
      },
      "-=0.2",
    )

    .from(
      statsRef.current ? gsap.utils.toArray(statsRef.current.children) : [],
      {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
      },
      "-=0.2",
    );

  return () => {
    splitFirst.revert();
    splitSecond.revert();
    tl.scrollTrigger?.kill();
  };
};
