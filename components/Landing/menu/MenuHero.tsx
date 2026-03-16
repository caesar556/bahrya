"use client";
import Image from "next/image";
import { MenuHeroProps } from "@/types/menu";

export default function MenuHero({
  overlineRef,
  headlineRef,
  subRef,
}: MenuHeroProps) {
  return (
    <section
      className="relative border-t border-gray-200  py-8  px-6 md:px-12 bg-white overflow-hidden"
      dir="rtl"
    >
      <div className="absolute inset-0 flex justify-center">
        <Image
          src="/logo-dark.svg"
          alt="شعار بحرية"
          height={300}
          width={450}
          className="object-cover opacity-[0.06]"
          loading="lazy"
        />
      </div>

      <div className="absolute top-24 left-24 w-64 h-64 border border-sky-200 rounded-full opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <span
          ref={overlineRef}
          className="flex items-center gap-4 text-xs tracking-[0.45em] text-sky-500 font-cairo mb-10 opacity-0"
        >
          <span className="w-12 h-px bg-sky-400" />
          قائمة المأكولات البحرية
        </span>

        {/* headline */}
        <div ref={headlineRef} className="opacity-0">
          <h1 className="font-amiri text-slate-900 leading-[1.05] text-[clamp(3rem,7vw,6rem)]">
            اكتشف
          </h1>

          <h1
            className="font-amiri leading-[1.05] text-[clamp(3rem,7vw,6rem)]"
            style={{
              background: "linear-gradient(95deg,#0369a1,#0ea5e9,#38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            طعم البحر
          </h1>

          <h2 className="font-amiri text-slate-300 text-[clamp(1.8rem,3vw,2.4rem)]">
            الحقيقي
          </h2>
        </div>

        {/* description */}
        <p
          ref={subRef}
          className="font-cairo text-slate-500 text-sm md:text-base leading-loose mt-10 max-w-md opacity-0"
        >
          من أعماق البحر إلى مائدتك، نقدم أجود المأكولات البحرية الطازجة
          المحضّرة بحرفية عالية منذ عام 1979.
        </p>
      </div>
    </section>
  );
}
