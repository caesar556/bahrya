"use client";

import { useRef } from "react";
import { ChevronDown, Waves, Star } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      data-gsap="hero-section"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/hero-bg.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.55) contrast(1.1) saturate(1.1)",
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(2,18,50,0.7) 0%, rgba(3,50,110,0.55) 40%, rgba(0,120,210,0.35) 100%)",
        }}
      />

      {/* Floating Blur Shapes */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-blue-300/10 blur-3xl" />
      </div>

      {/* Main Content */}
      <div
        className="relative z-20 max-w-4xl mx-auto px-6 text-center"
        dir="rtl"
      >
        {/* Badge */}
        <div
          ref={badgeRef}
          data-gsap="hero-badge"
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border border-sky-400/30 bg-white/5 backdrop-blur-sm"
        >
          <Star className="w-3.5 h-3.5 text-sky-300 fill-sky-300" />
          <span className="text-sky-200 text-sm font-medium tracking-widest">
            أطازج المأكولات البحرية
          </span>
          <Star className="w-3.5 h-3.5 text-sky-300 fill-sky-300" />
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          data-gsap="hero-headline"
          className="font-amiri text-white leading-tight mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
        >
          <span className="block drop-shadow-lg">طعام البحر</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(90deg, #38bdf8, #0ea5e9, #7dd3fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            على مائدتك
          </span>
        </h1>

        {/* Subline */}
        <p
          ref={sublineRef}
          data-gsap="hero-subline"
          className="text-white/70 text-lg md:text-xl leading-loose mb-10 max-w-2xl mx-auto font-cairo font-light"
        >
          نقدم لكم أشهى وأطيب المأكولات البحرية الطازجة، مباشرة من البحر إلى
          مائدتكم، بأسلوب راقٍ وإبداعي لا مثيل له
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          data-gsap="hero-cta"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="group relative px-9 py-4 rounded-2xl font-semibold text-white text-base overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/40"
            style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}
          >
            <span className="relative z-10">اكتشف القائمة</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
              }}
            />
          </a>

          <a
            href="#about"
            className="px-9 py-4 rounded-2xl font-semibold text-white text-base border border-white/25 bg-white/8 backdrop-blur-sm hover:bg-white/15 hover:border-sky-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            من نحن
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 flex items-center justify-center gap-10 md:gap-16">
          {[
            { number: "+٢٠٠", label: "طبق شهي" },
            { number: "١٠٠٪", label: "طازج يومياً" },
            { number: "+٥٠٠٠", label: "عميل سعيد" },
          ].map((stat, i) => (
            <div key={i} data-gsap="hero-stat" className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-sky-300 font-amiri drop-shadow-md">
                {stat.number}
              </div>
              <div className="text-white/45 text-xs mt-1 font-cairo tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        data-gsap="hero-scroll"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <Waves className="w-5 h-5 text-sky-400/50 animate-pulse" />
        <div className="animate-bounce mt-1">
          <ChevronDown className="w-4 h-4 text-white/35" />
        </div>
      </div>

      {/* Wave SVG */}
      <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-14 md:h-20"
          fill="white"
        >
          <path d="M0,80 C360,0 1080,80 1440,20 L1440,80 Z" />
        </svg>
      </div>
    </section>
  );
}
