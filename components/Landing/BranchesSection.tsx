"use client";

import { useRef } from "react";
import { MapPin, Clock, Phone, Navigation, Building2 } from "lucide-react";
import { branches } from "@/constants/constant";

export default function BranchesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="branches"
      ref={sectionRef}
      data-gsap="branches-section"
      dir="rtl"
      className="relative overflow-hidden py-28 md:py-36"
    >
      {/* ── background image ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/branches-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* ── light sky overlay ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(240,249,255,0.93) 0%, rgba(224,242,254,0.90) 50%, rgba(186,230,253,0.88) 100%)",
        }}
      />

      {/* ── soft ambient shapes ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-200/40 blur-3xl -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

      {/* ── giant watermark ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <span
          className="font-amiri text-sky-900/[0.04] whitespace-nowrap"
          style={{ fontSize: "clamp(10rem, 25vw, 22rem)", lineHeight: 1 }}
        >
          فروعنا
        </span>
      </div>

      {/* ── top wave connector ── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" fill="white">
          <path d="M0,0 C360,60 1080,0 1440,40 L1440,0 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── header ── */}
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
            <span
              style={{
                background: "linear-gradient(90deg, #0284c7, #0ea5e9, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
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

        {/* ── all 6 branch cards ── */}
        <div
          data-gsap="branches-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {branches.map((branch, i) => (
            <div
              key={branch.id}
              data-gsap={`branch-card-${i}`}
              className="group relative bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-sky-100 hover:border-sky-300 shadow-sm hover:shadow-xl hover:shadow-sky-200/60 transition-all duration-400 hover:-translate-y-1.5"
            >
              {/* top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-sky-400 to-blue-500" />

              <div className="p-6">
                {/* city + number */}
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className="font-amiri text-slate-800 leading-none"
                    style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)" }}
                  >
                    {branch.city}
                  </h3>
                  <span className="text-sky-100 font-amiri text-5xl font-bold leading-none mt-1 select-none group-hover:text-sky-200 transition-colors duration-300">
                    {String(branch.id).padStart(2, "0")}
                  </span>
                </div>

                <span className="inline-block text-xs text-sky-500 font-cairo mb-5 border-b border-sky-100 pb-4 w-full">
                  {branch.region}
                </span>

                {/* info rows */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                    <div>
                      <div className="text-slate-700 text-sm font-semibold font-cairo leading-tight">
                        {branch.district}
                      </div>
                      <div className="text-slate-400 text-xs font-cairo mt-0.5">
                        {branch.address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                    <span className="text-slate-600 text-sm font-cairo">
                      {branch.hours}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                    <span className="text-slate-600 text-sm font-cairo" dir="ltr">
                      {branch.phone}
                    </span>
                  </div>
                </div>

                {/* cta */}
                <a
                  href={`https://maps.google.com/?q=بحرية+${branch.city}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-semibold text-sm font-cairo text-sky-600 border border-sky-200 bg-sky-50/60 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  احصل على الاتجاهات
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── bottom stats bar ── */}
        <div
          data-gsap="branches-stats"
          className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { number: "+١٨", label: "فرع نشط", sub: "في المملكة" },
            { number: "٦", label: "مناطق", sub: "مغطاة" },
            { number: "٧ أيام", label: "متواصلة", sub: "طوال الأسبوع" },
            { number: "+٣٠٠", label: "موظف", sub: "متخصص" },
          ].map((stat, i) => (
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

      {/* ── bottom wave ── */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" fill="white">
          <path d="M0,60 C480,0 960,60 1440,20 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}
