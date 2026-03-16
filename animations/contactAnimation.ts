import { ContactAnimationProps } from "@/types/contact";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function contactAnimation({
  sectionRef,
  lottieRef,
  cardRef,
}: ContactAnimationProps) {
  if (!sectionRef.current || !lottieRef.current || !cardRef.current) return;

  const tl = gsap.timeline({
    defaults: { ease: "power3.inOut" },
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 78%",
      once: true,
    },
  });

  gsap.set(lottieRef.current, {
    opacity: 0,
    x: -190,
    y: 130,
    scale: 1.1,
    filter: "blur(10px)",
  });

  gsap.set(cardRef.current, {
    opacity: 0,
    x: 190,
    y: 130,
    scale: 1.2,
    filter: "blur(10px)",
  });

  tl.to(lottieRef.current, {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    duration: 1.6,
    ease: "expo.out",
  })

    .to(
      cardRef.current,
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.6,
        ease: "expo.out",
      },
      "-=1.1",
    );

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
