import gsap from "gsap";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

export const slideAnimation = (contentRef: React.RefObject<HTMLDivElement>) => {
  if (!contentRef.current) return;

  const titleEl = contentRef.current.querySelector('[data-anim="title"]');
  const subtitleEl = contentRef.current.querySelector('[data-anim="subtitle"]');
  const descEl = contentRef.current.querySelector('[data-anim="desc"]');

  // SplitText لو عايزة تعمل split على العنوان
  const splitTitle = new SplitText(titleEl, { type: "chars, words" });

  gsap.from(subtitleEl, { opacity: 0, y: 20, duration: 0.6 });
  gsap.from(splitTitle.chars, {
    opacity: 0,
    y: 50,
    stagger: 0.05,
    duration: 0.8,
  });
  gsap.from(descEl, { opacity: 0, y: 20, duration: 0.6, delay: 0.5 });
};
