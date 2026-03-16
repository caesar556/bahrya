interface MenuCtaProps {
  ctaRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuCta({ ctaRef }: MenuCtaProps) {
  return (
    <div
      ref={ctaRef}
      className="pt-12 pb-4 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
    >
      <a
        href="#contact"
        className="group inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 text-white font-cairo font-semibold text-sm px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-sky-200 hover:shadow-sky-300 hover:-translate-y-0.5"
      >
        احجز تجربتك الآن
      </a>

      <a
        href="#gallery"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-500 font-cairo text-sm transition-colors duration-300 underline underline-offset-4 decoration-slate-200 hover:decoration-sky-300"
      >
        تصفح معرض الأطباق
      </a>
    </div>
  );
}
