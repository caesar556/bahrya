"use client";

import { useRef } from "react";
import { Building2 } from "lucide-react";
import BranchesCard from "../common/BranchesCard";

const stats = [
  {
    number: "18+",
    label: "فرع",
    sub: "في أنحاء المملكة",
  },
  {
    number: "45+",
    label: "عام خبرة",
    sub: "في عالم البحريات",
  },
  {
    number: "1M+",
    label: "عميل سعيد",
    sub: "خدمناهم",
  },
  {
    number: "24/7",
    label: "خدمة",
    sub: "في بعض الفروع",
  },
];

export default function BranchesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="branches"
      ref={sectionRef}
      data-gsap="branches-section"
      dir="rtl"
      className="relative overflow-hidden py-24 md:py-28"
    >
      {/* watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <span
          className="font-amiri text-sky-900/[0.04] whitespace-nowrap"
          style={{ fontSize: "clamp(10rem, 25vw, 22rem)" }}
        >
          فروعنا
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* header */}
        <div data-gsap="branches-header" className="text-center mb-16 md:mb-20">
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
            نحن بجوارك{" "}
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-400 bg-clip-text text-transparent">
              دائماً
            </span>
          </h2>

          <p className="text-slate-500 text-base md:text-lg font-cairo font-light max-w-xl mx-auto leading-relaxed">
            أكثر من ١٨ فرع منتشرة في أرجاء المملكة لنكون قريبين منك في كل وقت
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-sky-400" />
            <div className="w-2 h-2 rounded-full bg-sky-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-sky-400" />
          </div>
        </div>
        <BranchesCard />
      </div>
    </section>
  );
}
