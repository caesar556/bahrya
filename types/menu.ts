import { RefObject } from "react";

export interface MenuHeroProps {
  overlineRef: React.RefObject<HTMLSpanElement | null>;
  headlineRef: React.RefObject<HTMLDivElement | null>;
  subRef: React.RefObject<HTMLParagraphElement | null>;
}
export interface MenuCtaProps {
  ctaRef: RefObject<HTMLDivElement | null>;
}

export interface MenuCinematicFrameProps {
  frameRef: React.RefObject<HTMLDivElement | null>;
  pillarsRef: React.RefObject<HTMLDivElement | null>;
}

export interface MenuAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  overlineRef: RefObject<HTMLSpanElement | null>;
  headlineRef: RefObject<HTMLDivElement | null>;
  subRef: RefObject<HTMLParagraphElement | null>;
  frameRef: RefObject<HTMLDivElement | null>;
  pillarsRef: RefObject<HTMLDivElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
}
