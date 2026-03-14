import gsap from "gsap";

interface HeroAnimationRefs {
  section: React.RefObject<HTMLElement | null>;
  headline: React.RefObject<HTMLHeadingElement | null>;
  subline: React.RefObject<HTMLParagraphElement | null>;
}

export function runHeroAnimation({ section, headline, subline }: HeroAnimationRefs): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const statsEls = section.current
    ? section.current.querySelectorAll("[data-gsap='hero-stat']")
    : [];

  const scrollEl = section.current
    ? section.current.querySelector("[data-gsap='hero-scroll']")
    : null;

  gsap.set([headline.current, subline.current, ...Array.from(statsEls), scrollEl], {
    autoAlpha: 0,
    y: 40,
  });

  tl.to(headline.current, {
    autoAlpha: 1,
    y: 0,
    duration: 1,
  })
    .to(
      subline.current,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
      },
      "-=0.5"
    )
    .to(
      Array.from(statsEls),
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
      },
      "-=0.4"
    )
    .to(
      scrollEl,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
      },
      "-=0.2"
    );

  return tl;
}
