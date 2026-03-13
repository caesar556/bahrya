"use client";

import { useRef } from "react";
import { MapPin, Clock, Phone, Navigation, Building2 } from "lucide-react";
import { branches } from "@/constants/constant";

export default function BranchesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = branches.filter((b) => b.featured);
  const rest = branches.filter((b) => !b.featured);

  return (
    <section
      id="branches"
      ref={sectionRef}
      data-gsap="branches-section"
      dir="rtl"
      className="relative overflow-hidden bg-[#050f20] py-28 md:py-36"
    >
      {/* ── top wave connector ── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 z-10">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-14 md:h-20" fill="white">
          <path d="M0,80 C360,0 1080,80 1440,20 L1440,80 Z" />
        </svg>
      </div>

      {/* ── ambient glow orbs ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-sky-600/8 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-sky-900/20 blur-3xl" />
      </div>

      {/* ── subtle grid ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(125,211,252,1) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── giant watermark ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="font-amiri text-white/[0.025] whitespace-nowrap"
          style={{ fontSize: "clamp(10rem, 25vw, 22rem)", lineHeight: 1 }}
        >
          فروعنا
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── header ── */}
        <div data-gsap="branches-header" className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sky-500/30 bg-sky-500/10 backdrop-blur-sm mb-6">
            <Building2 className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-sky-400 text-sm font-medium font-cairo tracking-widest">
              فروعنا في المملكة
            </span>
          </div>

          <h2
            className="font-amiri text-white leading-tight mb-4"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}
          >
            نحن بجوارك{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #38bdf8, #0ea5e9, #7dd3fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              دائماً
            </span>
          </h2>

          <p className="text-slate-400 text-base md:text-lg font-cairo font-light max-w-xl mx-auto leading-relaxed">
            أكثر من ١٨ فرع منتشرة في أرجاء المملكة لنكون قريبين منك في كل
            وقت
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-sky-500/60" />
            <div className="w-2 h-2 rounded-full bg-sky-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-sky-500/60" />
          </div>
        </div>

        {/* ── featured cards (3 large) ── */}
        <div
          data-gsap="branches-featured"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5"
        >
          {featured.map((branch, i) => (
            <div
              key={branch.id}
              data-gsap={`branch-card-${i}`}
              className="group relative rounded-3xl overflow-hidden border border-white/8 hover:border-sky-500/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-900/40"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* card top gradient bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${branch.color}`} />

              {/* glow on hover */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${branch.color} pointer-events-none`}
                style={{ opacity: 0 }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "0.05")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.opacity = "0")
                }
              />

              <div className="p-7">
                {/* tag */}
                {branch.tag && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold font-cairo px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/25 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                    {branch.tag}
                  </span>
                )}

                {/* city + number */}
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className="font-amiri text-white"
                    style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}
                  >
                    {branch.city}
                  </h3>
                  <span className="text-white/10 font-amiri text-5xl font-bold leading-none mt-1 select-none">
                    {String(branch.id).padStart(2, "0")}
                  </span>
                </div>

                <span className="inline-block text-xs text-sky-400/80 font-cairo mb-5 border-b border-sky-500/20 pb-4 w-full">
                  {branch.region}
                </span>

                {/* info rows */}
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-white/90 text-sm font-semibold font-cairo leading-tight">
                        {branch.district}
                      </div>
                      <div className="text-slate-500 text-xs font-cairo mt-0.5">
                        {branch.address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                    </div>
                    <span className="text-slate-300 text-sm font-cairo">
                      {branch.hours}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5 text-sky-400" />
                    </div>
                    <span className="text-slate-300 text-sm font-cairo" dir="ltr">
                      {branch.phone}
                    </span>
                  </div>
                </div>

                {/* cta */}
                <a
                  href={`https://maps.google.com/?q=${branch.city}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm font-cairo text-sky-400 border border-sky-500/25 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  احصل على الاتجاهات
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── remaining branches (compact row) ── */}
        <div
          data-gsap="branches-rest"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {rest.map((branch, i) => (
            <div
              key={branch.id}
              data-gsap={`branch-mini-${i}`}
              className="group flex items-center gap-5 p-5 rounded-2xl border border-white/6 hover:border-sky-500/30 hover:bg-white/[0.03] transition-all duration-300"
            >
              {/* number circle */}
              <div
                className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${branch.color} flex items-center justify-center shadow-lg`}
              >
                <span className="text-white font-bold font-amiri text-lg leading-none">
                  {branch.id}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="text-white font-semibold font-amiri text-lg leading-tight">
                    {branch.city}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-cairo">
                  <MapPin className="w-3 h-3 text-sky-500/60 shrink-0" />
                  <span className="truncate">{branch.district}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-cairo mt-1">
                  <Clock className="w-3 h-3 text-sky-500/60 shrink-0" />
                  <span>{branch.hours}</span>
                </div>
              </div>

              <Navigation className="w-4 h-4 text-white/10 group-hover:text-sky-400 transition-colors duration-300 shrink-0" />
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
              className="relative text-center py-6 px-4 rounded-2xl border border-white/6 overflow-hidden group hover:border-sky-500/25 transition-all duration-300"
            >
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-sky-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="text-3xl md:text-4xl font-bold font-amiri text-sky-400 mb-1">
                {stat.number}
              </div>
              <div className="text-white/70 font-semibold text-sm font-cairo">
                {stat.label}
              </div>
              <div className="text-slate-600 text-xs font-cairo mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── bottom wave ── */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 md:h-14" fill="#050f20">
          <path d="M0,0 C480,60 960,0 1440,40 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
