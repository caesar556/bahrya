export const isReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isMobile =
  typeof window !== "undefined" && window.innerWidth < 768;
