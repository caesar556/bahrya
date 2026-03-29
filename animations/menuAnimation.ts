import { MenuAnimationProps } from "@/types/menu";
import { gsap, ScrollTrigger } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion } from "@/utils/motion";

export function menuAnimation(props: MenuAnimationProps) {
  const {
    sectionRef,
    overlineRef,
    headlineRef,
    subRef,
    frameRef,
    pillarsRef,
    ctaRef,
  } = props;

  const section = sectionRef.current;

  if (!section) return;
  if (isReducedMotion) return;

  return withAnimationContext(sectionRef, () => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
        });

        // 🎬 flow نظيف زي about
        tl.from(overlineRef.current, {
          x: 20,
          opacity: 0,
          duration: 0.5,
        })

          .from(
            headlineRef.current,
            {
              y: 50,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.3",
          )

          .from(
            subRef.current,
            {
              x: 60,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.4",
          )

          // العنصر الكبير (frame)
          .from(
            frameRef.current,
            {
              y: 30,
              scale: 0.96,
              opacity: 0,
              duration: 1,
              force3D: true,
            },
            "-=0.2",
          )

          .from(
            pillarsRef.current ? Array.from(pillarsRef.current.querySelectorAll(".group")) : [],
            {
              y: 30,
              opacity: 0,
              stagger: 0.15,
              duration: 0.7,
            },
            "+=0.1",
          )

          .from(
            ctaRef.current,
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
            },
            "-=0.3",
          );
      },
    });
  });
}
