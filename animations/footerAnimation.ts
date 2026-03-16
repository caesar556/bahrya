import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

interface FooterAnimationProps {
  footerRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLDivElement | null>;
  columnsRef: RefObject<(HTMLDivElement | null)[]>;
  bottomRef: RefObject<HTMLDivElement | null>;
}

export function footerAnimation({
  footerRef,
  logoRef,
  columnsRef,
  bottomRef,
}: FooterAnimationProps) {
  if (!footerRef.current) return;

  const ctx = gsap.context(() => {
    if (logoRef.current) {
      gsap.set(logoRef.current, { opacity: 0, y: 30, scale: 0.9 });
    }

    const validColumns = columnsRef.current?.filter(Boolean) ?? [];
    if (validColumns.length) {
      gsap.set(validColumns, { opacity: 0, y: 40 });
    }

    if (bottomRef.current) {
      gsap.set(bottomRef.current, { opacity: 0, y: 20 });
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 85%",
        once: true,
      },
    });

    if (logoRef.current) {
      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
      });
    }

    if (validColumns.length) {
      tl.to(
        validColumns,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
        },
        logoRef.current ? "-=0.3" : "0",
      );
    }

    if (bottomRef.current) {
      tl.to(
        bottomRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=0.2",
      );
    }
  }, footerRef);

  return () => ctx.revert();
}
