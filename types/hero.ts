export type HeroAnimationProps = {
  imageRef: React.RefObject<HTMLDivElement>;
  headlineRef: React.RefObject<HTMLHeadingElement>;
  headlineSplitRef: React.RefObject<HTMLSpanElement>;
  sublineRef: React.RefObject<HTMLParagraphElement>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
  indicatorRef: React.RefObject<HTMLDivElement>;
};
