import { gsap } from "@/lib/gsap-plugins";

export function withAnimationContext(
  scope: React.RefObject<HTMLElement | null>,
  fn: () => void,
) {
  if (!scope.current) return () => {};

  const ctx = gsap.context(fn, scope);
  return () => ctx.revert();
}
