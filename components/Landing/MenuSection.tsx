"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { menuAnimation } from "@/animations/menuAnimation";

import MenuHero from "./menu/MenuHero";
import MenuImageBand from "./menu/MenuImageBand";
import MenuPillars from "./menu/MenuPillars";
import MenuTicker from "./menu/MenuTicker";
import MenuCta from "./menu/MenuCta";

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cleanup = menuAnimation({
      sectionRef,
      overlineRef,
      headlineRef,
      subRef,
      dividerRef,
      imageRef,
      pillarsRef,
      ctaRef,
    });
    return cleanup;
  });

  return (
    <section
      id="menu"
      ref={sectionRef}
      dir="rtl"
      className="relative bg-white py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(186,230,255,0.25),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <MenuHero
          overlineRef={overlineRef}
          headlineRef={headlineRef}
          subRef={subRef}
          dividerRef={dividerRef}
        />

        <MenuImageBand imageRef={imageRef} />
      </div>

      <MenuTicker />

      <div className="max-w-6xl mx-auto px-6">
        <div className="border border-slate-100 rounded-3xl overflow-hidden mt-0">
          <MenuPillars pillarsRef={pillarsRef} />
        </div>

        <MenuCta ctaRef={ctaRef} />
      </div>
    </section>
  );
}
