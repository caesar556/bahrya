"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { menuCategories } from "@/constants/constant";
import { menuAnimation } from "@/animations/menuAnimation";

import MenuHeader from "./menu/MenuHeader";
import MenuCategoryItem from "./menu/MenuCategoryItem";
import MenuMarquee from "./menu/MenuMarquee";
import MenuCta from "./menu/MenuCta";

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cleanup = menuAnimation({
      sectionRef,
      badgeRef,
      titleRef,
      subtitleRef,
      itemsRef,
      ctaRef,
    });
    return cleanup;
  });

  return (
    <section
      id="menu"
      ref={sectionRef}
      dir="rtl"
      className="relative bg-slate-950 py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(14,165,233,0.12),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_110%,rgba(14,165,233,0.07),transparent)] pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="absolute -top-px left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-[60px] rotate-180 fill-white"
        >
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>
      <div className="absolute -bottom-px left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-[60px] fill-white"
        >
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <MenuHeader
          badgeRef={badgeRef}
          titleRef={titleRef}
          subtitleRef={subtitleRef}
        />

        <MenuMarquee />

        <div className="space-y-1">
          {menuCategories.map((category, i) => (
            <MenuCategoryItem
              key={i}
              category={category}
              index={i}
              itemRef={(el) => {
                if (el) itemsRef.current[i] = el;
              }}
            />
          ))}
        </div>

        <MenuCta ctaRef={ctaRef} />
      </div>
    </section>
  );
}
