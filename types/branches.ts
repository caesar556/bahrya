export type BranchesAnimationProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
  headerRef: React.RefObject<HTMLDivElement | null>;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
};

export type StatsAnimationRef = {
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
};
