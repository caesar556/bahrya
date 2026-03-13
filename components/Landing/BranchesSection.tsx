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
      {/* background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[url('/branches-bg.jpg')] bg-cover bg-center"
      />

      {/* overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-br from-sky-50/95 via-sky-100/90 to-sky-200/85"
      />

      {/* ambient shapes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-200/40 blur-3xl -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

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

      {/* top wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14"
          fill="white"
        >
          <path d="M0,0 C360,60 1080,0 1440,40 L1440,0 Z" />
        </svg>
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

        {/* stats */}
        <div
          data-gsap="branches-stats"
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="relative text-center py-6 px-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-sky-100 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/80 transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="text-3xl md:text-4xl font-bold font-amiri text-sky-500 mb-1">
                {stat.number}
              </div>

              <div className="text-slate-700 font-semibold text-sm font-cairo">
                {stat.label}
              </div>

              <div className="text-slate-400 text-xs font-cairo mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14"
          fill="white"
        >
          <path d="M0,60 C480,0 960,60 1440,20 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}
