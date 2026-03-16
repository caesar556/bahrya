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