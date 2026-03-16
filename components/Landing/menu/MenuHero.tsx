interface MenuHeroProps {
  overlineRef: React.RefObject<HTMLSpanElement | null>;
  headlineRef: React.RefObject<HTMLDivElement | null>;
  subRef: React.RefObject<HTMLParagraphElement | null>;
  dividerRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuHero({
  overlineRef,
  headlineRef,
  subRef,
  dividerRef,
}: MenuHeroProps) {
  return (
    <div className="relative text-center mb-16">
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-amiri text-[clamp(6rem,20vw,16rem)] text-sky-50 leading-none tracking-widest"
          style={{ WebkitTextStroke: "1px #e0f2fe" }}
        >
          بحرية
        </span>
      </div>

      <div className="relative z-10">
        <span
          ref={overlineRef}
          className="inline-flex items-center gap-3 font-cairo text-xs tracking-[0.3em] text-sky-500 uppercase mb-8 opacity-0"
        >
          <span className="block w-8 h-px bg-sky-300" />
          اكتشف قائمتنا
          <span className="block w-8 h-px bg-sky-300" />
        </span>

        <div ref={headlineRef} className="opacity-0">
          <h2 className="font-amiri text-slate-900 leading-tight mb-2" style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}>
            اكتشف طعم البحر
          </h2>
          <h2
            className="font-amiri leading-tight"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              background: "linear-gradient(90deg, #0ea5e9, #38bdf8, #7dd3fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            الحقيقي
          </h2>
        </div>

        <p
          ref={subRef}
          className="font-cairo text-slate-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed mt-6 opacity-0"
        >
          من أعماق المحيط إلى مائدتك — مأكولات بحرية طازجة محضّرة بأسلوب راقٍ
          يجمع بين الأصالة والإبداع.
        </p>

        <div ref={dividerRef} className="mt-10 flex items-center justify-center gap-4 opacity-0">
          <span className="block h-px w-16 bg-gradient-to-r from-transparent to-sky-300" />
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-sky-400" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 3c-1.5 4-5 6-8 6 0 5 3 9 8 12 5-3 8-7 8-12-3 0-6.5-2-8-6z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="block h-px w-16 bg-gradient-to-l from-transparent to-sky-300" />
        </div>
      </div>
    </div>
  );
}
