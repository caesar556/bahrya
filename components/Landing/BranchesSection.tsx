"use client";

import { useRef } from "react";
import { Building2 } from "lucide-react";
import BranchStatsGrid from "../common/BranchStatsGrid";
import { useGSAP } from "@gsap/react";
import { branchesAnimation } from "@/animations/branchesAnimation";

export default function BranchesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      return branchesAnimation({
        sectionRef,
        headerRef,
        titleRef,
        statsContainerRef,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="branches"
      ref={sectionRef}
      data-gsap="branches-section"
      dir="rtl"
      className="relative overflow-hidden py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <span
          className="font-amiri text-sky-900/[0.04] whitespace-nowrap"
          style={{ fontSize: "clamp(10rem, 25vw, 22rem)" }}
        >
          بحرية
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* header */}
        <div
          ref={headerRef}
          data-gsap="branches-header"
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sky-300 bg-white/70 backdrop-blur-sm mb-6 shadow-sm shadow-sky-100">
            <Building2 className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-sky-600 text-sm font-medium font-cairo tracking-widest">
              فروعنا في المملكة
            </span>
          </div>

          <h2
            className="font-amiri text-slate-800 leading-tight mb-4"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}
          >
            <span ref={titleRef}>نحن بجوارك </span>
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-400 bg-clip-text text-transparent">
              دائماً
            </span>
          </h2>

          <p
            ref={sublineRef}
            className="text-slate-500 text-base md:text-lg font-cairo font-light max-w-xl mx-auto leading-relaxed"
          >
            أكثر من ١٨ فرع منتشرة في أرجاء المملكة لنكون قريبين منك في كل وقت
          </p>
        </div>

        <div ref={statsContainerRef}>
          <BranchStatsGrid />
        </div>
      </div>
    </section>
  );
}
