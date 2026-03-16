import { RefObject } from "react";

export interface ContactAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  lottieRef: RefObject<HTMLDivElement | null>;
  cardRef: RefObject<HTMLDivElement | null>;
}