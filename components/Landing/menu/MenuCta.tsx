interface MenuCtaProps {
  ctaRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuCta({ ctaRef }: MenuCtaProps) {
  return (
    <div
      ref={ctaRef}
      className="py-14 flex flex-col sm:flex-row items-center justify-center gap-5 opacity-0"
      dir="rtl"
    >
      <a
        href="#contact"
        className="group relative inline-flex items-center gap-3 overflow-hidden bg-sky-600 hover:bg-sky-500 text-white font-cairo font-semibold text-sm px-10 py-4 rounded-full transition-all duration-300 shadow-xl shadow-sky-200/60 hover:shadow-sky-300/70 hover:-translate-y-0.5"
      >
        <span className="relative z-10">احجز تجربتك معنا</span>
        <span className="relative z-10 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-2.5 h-2.5"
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

      <span className="hidden sm:block text-slate-200 select-none">|</span>

      <a
        href="#gallery"
        className="font-cairo text-slate-400 hover:text-sky-500 text-sm transition-colors duration-300 tracking-wide"
      >
        تصفح المعرض
      </a>
    </div>
  );
}
