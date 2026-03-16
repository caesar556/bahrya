import { RefObject } from "react";

export type SlideProps = {
  image: string;
  subtitle: string;
  title: string;
  desc: string;
  priority?: boolean;
};

export interface GallerySlideAnimationProps {
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  descRef: RefObject<HTMLParagraphElement | null>;
}

export interface GallerySectionAnimationProps {
  sectionRef: RefObject<HTMLElement | null>;
  carouselRef: RefObject<HTMLDivElement | null>;
}

export type SlideNavProps = {
  total: number;
  current: number;
};