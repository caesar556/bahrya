interface MenuCtaProps {
  ctaRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuCta({ ctaRef }: MenuCtaProps) {
  return (
    <div
      ref={ctaRef}
      className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-5 opacity-0"
    >
      <a
        href="#contact"
        className="group relative inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-400 text-white font-cairo font-semibold text-sm px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-sky-500/25 hover:shadow-sky-400/40 hover:scale-105"
      >
        <span>احجز طاولتك الآن</span>
        <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-3 h-3"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              d="M19 12H5M12 5l-7 7 7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </a>

      <a
        href="#gallery"
        className="inline-flex items-center gap-2 border border-white/20 hover:border-sky-500/50 text-slate-400 hover:text-sky-400 font-cairo text-sm px-10 py-4 rounded-full transition-all duration-300 hover:bg-sky-500/5"
      >
        تصفح المعرض
      </a>
    </div>
  );
}
