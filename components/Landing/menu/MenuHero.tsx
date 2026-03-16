interface MenuHeroProps {
  overlineRef: React.RefObject<HTMLSpanElement | null>;
  headlineRef: React.RefObject<HTMLDivElement | null>;
  subRef: React.RefObject<HTMLParagraphElement | null>;
}

export default function MenuHero({
  overlineRef,
  headlineRef,
  subRef,
}: MenuHeroProps) {
  return (
    <div className="relative mb-10 px-6 md:px-12" dir="rtl">
      <div
        aria-hidden
        className="absolute left-0 top-1/2 -translate-y-1/2 select-none pointer-events-none"
      >
        <span
          className="font-amiri text-[clamp(8rem,22vw,18rem)] leading-none text-sky-50"
          style={{ WebkitTextStroke: "1.5px #bae6fd" }}
        >
          ١٩٧٩
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <span
          ref={overlineRef}
          className="inline-flex items-center gap-3 font-cairo text-[11px] tracking-[0.35em] text-sky-500 uppercase mb-8 opacity-0"
        >
          <span className="block w-10 h-px bg-sky-200" />
          قائمة بحرية للمأكولات البحرية
        </span>

        <div ref={headlineRef} className="opacity-0">
          <h2
            className="font-amiri text-slate-900 leading-[1.05] block"
            style={{ fontSize: "clamp(3.2rem, 8.5vw, 7rem)" }}
          >
            اكتشف
          </h2>
          <div className="flex items-baseline gap-4 flex-wrap">
            <h2
              className="font-amiri leading-[1.05]"
              style={{
                fontSize: "clamp(3.2rem, 8.5vw, 7rem)",
                background: "linear-gradient(100deg, #0369a1, #0ea5e9, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              طعم البحر
            </h2>
            <span
              className="font-amiri text-slate-300 hidden md:block"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
            >
              الحقيقي
            </span>
          </div>
          <h2
            className="font-amiri text-slate-300 md:hidden leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            الحقيقي
          </h2>
        </div>

        <p
          ref={subRef}
          className="font-cairo text-slate-400 text-sm md:text-base leading-loose mt-8 max-w-sm opacity-0"
        >
          من أعماق البحر إلى مائدتك أجود المأكولات البحرية الطازجة، محضّرة
          بحرفية عالية منذ ١٩٧٩.
        </p>
      </div>
    </div>
  );
}
