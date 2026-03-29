import { ContactAnimationProps } from "@/types/contact";
import { gsap, ScrollTrigger } from "@/lib/gsap-plugins";
import { withAnimationContext } from "@/utils/animationContext";
import { isReducedMotion } from "@/utils/motion";
export function contactAnimation({
  sectionRef,
  lottieRef,
  cardRef,
}: ContactAnimationProps) {
  if (!sectionRef.current || !lottieRef.current || !cardRef.current) return;
  if (isReducedMotion) return;

  return withAnimationContext(sectionRef, () => {
    gsap.set([lottieRef.current, cardRef.current], {
      opacity: 0,
      y: 60,
    });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,

      onEnter: () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
        });

        tl.to(lottieRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          force3D: true,
        })

          .to(
            cardRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
            },
            "+=0.2",
          );
      },
    });
  });
}
