"use client";
import Image from "next/image";
import { menuPillars } from "@/constants/constant";
import { MenuCinematicFrameProps } from "@/types/menu";

export default function MenuCinematicFrame({
  frameRef,
  pillarsRef,
}: MenuCinematicFrameProps) {
  return (
    <section
      ref={frameRef}
      className="relative overflow-hidden opacity-0 bg-black"
      style={{
        height: "clamp(480px,82vh,920px)",
        width: "100vw",
        marginLeft: "calc(-50vw + 50%)",
      }}
    >
      <Image
        src="/about-bg.jpg"
        alt="مأكولات بحرية"
        fill
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-black/60" />

      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none"
      >
        <span
          className="font-amiri text-[clamp(8rem,20vw,20rem)] text-white/[0.025]"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}
        >
          بحرية
        </span>
      </div>

      <div className="absolute top-12 right-10 md:right-14 text-white/80 font-cairo tracking-[0.2em] text-xs">
        مطعم بحرية
      </div>

      <div className="absolute left-14 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <span
          className="font-cairo text-white/25 text-[10px] tracking-[0.5em]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          SEA FOOD
        </span>
        <span className="w-px h-24 bg-white/20" />
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-6">
        <div
          ref={pillarsRef}
          className="max-w-6xl mx-auto bg-white/[0.08] border border-white/10 rounded-2xl shadow-xl"
        >
          <div className="grid md:grid-cols-3 gap-10 px-8 py-10">
            {menuPillars.map((pillar, i) => (
              <div key={i} className="group flex items-start gap-5">
                <span className="font-amiri text-4xl text-white/20 group-hover:text-sky-400 transition-colors duration-300">
                  {pillar.number}
                </span>

                <div>
                  <h3 className="font-amiri text-xl text-white mb-2 group-hover:text-sky-300 transition-colors duration-300">
                    {pillar.title}
                  </h3>

                  <p className="font-cairo text-white/60 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
