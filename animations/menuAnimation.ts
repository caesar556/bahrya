import { MenuAnimationProps } from "@/types/menu";
import { gsap, ScrollTrigger } from "@/lib/gsap-plugins";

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

  // Initial state (خفيف)
  gsap.set([overline, headline, sub, frame, pillars, cta], { opacity: 0 });

  gsap.set(overline, { x: 20 });
  gsap.set(headline, { y: 50 });
  gsap.set(sub, { x: 80 });

  // بس العنصر الكبير ناخد بالنا منه
  gsap.set(frame, {
    y: 30,
    scale: 0.96,
    force3D: true,
  });

  gsap.set(pillars, { y: 30 });
  gsap.set(cta, { y: 20 });

  const tl = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      once: true,
    },
  });

  tl.to(overline, { opacity: 1, x: 0, duration: 0.5 })
    .to(headline, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3")
    .to(sub, { opacity: 1, x: 0, duration: 0.6 }, "-=0.5")
    .to(
      frame,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
      },
      "-=0.2",
    )
    .to(pillars, { opacity: 1, y: 0, duration: 0.7 }, "-=0.7")
    .to(cta, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4");

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
