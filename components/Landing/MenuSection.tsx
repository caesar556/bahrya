"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { menuAnimation } from "@/animations/menuAnimation";

import MenuHero from "./menu/MenuHero";
import MenuCinematicFrame from "./menu/MenuCinematicFrame";
import MenuTicker from "./menu/MenuTicker";
import MenuCta from "../Cta/MenuCta";

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cleanup = menuAnimation({
      sectionRef,
      overlineRef,
      headlineRef,
      subRef,
      frameRef,
      pillarsRef,
      ctaRef,
    });
    return cleanup;
  });

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative bg-white overflow-hidden pt-24"
    >
      <MenuHero
        overlineRef={overlineRef}
        headlineRef={headlineRef}
        subRef={subRef}
      />

      <MenuCinematicFrame frameRef={frameRef} pillarsRef={pillarsRef} />

      <MenuTicker />

      <div className="max-w-6xl mx-auto px-6">
        <MenuCta ctaRef={ctaRef} />
      </div>
    </section>
  );
}
