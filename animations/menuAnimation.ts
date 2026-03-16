import { MenuAnimationProps } from "@/types/menu";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function menuAnimation({
  sectionRef,
  overlineRef,
  headlineRef,
  subRef,
  frameRef,
  pillarsRef,
  ctaRef,
}: MenuAnimationProps) {
  const section = sectionRef.current;
  const overline = overlineRef.current;
  const headline = headlineRef.current;
  const sub = subRef.current;
  const frame = frameRef.current;
  const pillars = pillarsRef.current;
  const cta = ctaRef.current;

  if (!section || !overline || !headline || !sub || !frame || !pillars || !cta)
    return;

  gsap.set([overline, headline, sub, frame, pillars, cta], { opacity: 0 });

  gsap.set(overline, {
    x: 30,
    willChange: "transform, opacity",
    force3D: true,
  });
  gsap.set(headline, {
    y: 80,
    willChange: "transform, opacity",
    force3D: true,
  });
  gsap.set(sub, { x: 150, willChange: "transform, opacity", force3D: true });
  gsap.set(frame, {
    y: 60,
    scale: 0.92,
    filter: "blur(8px)",
    willChange: "transform, opacity, filter",
    force3D: true,
  });
  gsap.set(pillars, { y: 40, willChange: "transform, opacity", force3D: true });
  gsap.set(cta, { y: 30, willChange: "transform, opacity", force3D: true });

  const tl = gsap.timeline({
    defaults: { ease: "power3.inOut" },
    scrollTrigger: {
      trigger: section,
      start: "top 72%",
      once: true,
    },
  });

  tl.to(overline, { opacity: 1, x: 0, duration: 0.7 })
    .to(headline, { opacity: 1, y: 0, duration: 1.1 }, "-=0.35")
    .to(sub, { opacity: 1, x: 0, duration: 0.8 }, "-=0.6")
    .to(
      frame,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.3,
        ease: "expo.out",
      },
      "-=0.3",
    )
    .to(pillars, { opacity: 1, y: 0, duration: 0.9 }, "-=0.9")
    .to(cta, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5");

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
