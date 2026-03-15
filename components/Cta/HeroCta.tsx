import { CtaAnimationProps } from "@/types/hero";

export default function HeroCta({ ctaRef }: CtaAnimationProps) {
  return (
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
  );
}
