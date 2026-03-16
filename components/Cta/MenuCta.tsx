"use client";

import { Button } from "@/components/ui/button";
import { MenuCtaProps } from "@/types/menu";
import { ArrowLeft } from "lucide-react";

export default function MenuCta({ ctaRef }: MenuCtaProps) {
  return (
    <div
      ref={ctaRef}
      className="py-14 flex flex-col sm:flex-row items-center justify-center gap-5 opacity-0"
      dir="rtl"
    >
      <Button
        asChild
        className="relative inline-flex items-center gap-3 bg-sky-600 hover:bg-sky-500 text-white font-cairo font-semibold text-sm px-10 py-6 rounded-full transition-all duration-300 shadow-xl shadow-sky-200/60 active:shadow-sky-300/70 active:-translate-y-0.5"
      >
        <a href="#contact" className="flex items-center gap-3">
          <span className="relative z-10">احجز تجربتك معنا</span>
          <span className="relative z-10 w-5 h-5 flex items-center justify-center rounded-full bg-white/20">
            <ArrowLeft className="w-3 h-3 text-white" strokeWidth={2.5} />
          </span>
        </a>
      </Button>

      <span className="hidden sm:block text-slate-200 select-none">|</span>

      <Button
        asChild
        variant="link"
        className="font-cairo text-slate-400 active:text-sky-500 text-sm transition-colors duration-300 tracking-wide"
      >
        <a href="#gallery">تصفح المعرض</a>
      </Button>
    </div>
  );
}
