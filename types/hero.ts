export type HeroAnimationProps = {
  imageRef: React.RefObject<HTMLDivElement | null>;
  headlineRef: React.RefObject<HTMLHeadingElement | null>;
  headlineSplitRef: React.RefObject<HTMLSpanElement | null>;
  sublineRef: React.RefObject<HTMLParagraphElement | null>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  ctaRef: React.RefObject<HTMLDivElement | null>;
  indicatorRef: React.RefObject<HTMLDivElement | null>;
};

export type CtaAnimationProps = {
  ctaRef: React.RefObject<HTMLDivElement | null>;
};
