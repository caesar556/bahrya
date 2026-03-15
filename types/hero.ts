export type HeroAnimationProps = {
  imageRef: React.RefObject<HTMLDivElement | null>;
  headlineRef: React.RefObject<HTMLHeadingElement | null>;
  headlineSplitRef: React.RefObject<HTMLSpanElement | null>;
  sublineRef: React.RefObject<HTMLParagraphElement | null>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  indicatorRef: React.RefObject<HTMLDivElement | null>;
};


