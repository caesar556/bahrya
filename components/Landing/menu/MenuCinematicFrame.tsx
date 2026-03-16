import Image from "next/image";
import { menuPillars } from "@/constants/constant";

interface MenuCinematicFrameProps {
  frameRef: React.RefObject<HTMLDivElement | null>;
  pillarsRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuCinematicFrame({
  frameRef,
  pillarsRef,
}: MenuCinematicFrameProps) {
  return (
    <div
      ref={frameRef}
      className="relative overflow-hidden opacity-0"
      style={{
        height: "clamp(420px, 78vh, 860px)",
        width: "100vw",
        marginLeft: "calc(-50vw + 50%)",
      }}
    >
      <Image
        src="/about-bg.jpg"
        alt="مأكولات بحرية بحرية"
        fill
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-slate-900/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/20" />

      <div
        aria-hidden
        className="absolute top-6 left-1/2 -translate-x-1/2 select-none pointer-events-none"
      >
        <span
          className="font-amiri text-[clamp(5rem,16vw,14rem)] leading-none text-white/5"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.07)" }}
        >
          بحرية
        </span>
      </div>

      <div className="absolute top-8 right-8 md:top-10 md:right-12" dir="rtl">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/15 rounded-full px-5 py-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-cairo text-white/80 text-xs tracking-wide">
            طازج يومياً
          </span>
        </div>
      </div>

      <div
        className="absolute top-1/2 left-12 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3"
        aria-hidden
      >
        <span
          className="font-cairo text-white/25 text-[10px] tracking-[0.4em] uppercase"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Bahrya Seafood
        </span>
        <span className="w-px h-16 bg-white/15" />
      </div>

      <div className="absolute bottom-0 left-0 right-0" dir="rtl">
        <div
          ref={pillarsRef}
          className="backdrop-blur-xl bg-white/8 border-t border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3">
              {menuPillars.map((pillar, i) => (
                <div
                  key={i}
                  className={`group py-7 md:py-8 px-0 md:px-8
                    ${i > 0 ? "md:border-r border-t md:border-t-0 border-white/10" : ""}
                  `}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-amiri text-3xl text-white/20 leading-none shrink-0 mt-1 group-hover:text-sky-400/50 transition-colors duration-500">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-amiri text-xl text-white/90 mb-2 group-hover:text-sky-200 transition-colors duration-500">
                        {pillar.title}
                      </h3>
                      <p className="font-cairo text-white/45 text-xs leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
