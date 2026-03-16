"use client";

import { Button } from "@/components/ui/button";

export default function HeroCta() {
  return (
    <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
      <Button
        asChild
        className="relative overflow-hidden px-9 py-6 rounded-2xl font-semibold text-white text-base transition-transform duration-300 transform active:scale-105 active:shadow-2xl active:shadow-sky-500/40"
        style={{
          background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
        }}
      >
        <a href="#menu" className="relative z-10">
          اكتشف القائمة
        </a>
      </Button>

      <Button
        asChild
        className="px-9 py-6 rounded-2xl font-semibold text-white text-base border border-white/25 bg-white/8 backdrop-blur-sm transition-all duration-300 transform active:scale-105 active:shadow-lg active:bg-white/15 active:border-sky-400/50"
      >
        <a href="#about">من نحن</a>
      </Button>
    </div>
  );
}
