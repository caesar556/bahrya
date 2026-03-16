export type AboutAnimationProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
  imageRef: React.RefObject<HTMLImageElement | null>;
  badgeRef: React.RefObject<HTMLSpanElement | null>;
  headlineRef: React.RefObject<HTMLHeadingElement | null>;
  sublineFirstRef: React.RefObject<HTMLParagraphElement | null>;
  sublineSecondRef: React.RefObject<HTMLParagraphElement | null>;
  buttonsRef: React.RefObject<HTMLDivElement | null>;
  valuesRef: React.MutableRefObject<(HTMLElement | null)[]>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
};
