"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ChevronDown, Waves } from "lucide-react";
import HeroCta from "../Cta/HeroCta";
import { heroStats } from "@/constants/constant";
import { heroAnimation } from "@/animations/heroAnimation";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const headlineSplitRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      let cleanup: (() => void) | undefined;
      let raf1: number;
      let raf2: number;

      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          cleanup =
            heroAnimation({
              headlineSplitRef,
              imageRef,
              headlineRef,
              sublineRef,
              statsRef,
              indicatorRef,
            }) ?? undefined;
        });
      });

      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
        cleanup?.();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-gsap="hero-section"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 z-0 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{
            filter: "brightness(0.55) contrast(1.1) saturate(1.1)",
          }}
        >
          <source src="/hero_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(2,18,50,0.7) 0%, rgba(3,50,110,0.55) 40%, rgba(0,120,210,0.35) 100%)",
        }}
      />

      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-blue-300/10 blur-3xl" />
      </div>

      <div
        className="relative z-20 max-w-4xl mx-auto px-6 text-center"
        dir="rtl"
      >
        <h1
          data-gsap="hero-headline"
          className="font-amiri text-white leading-tight mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
        >
          <span
            className="block drop-shadow-lg"
            style={{ WebkitTextStroke: "1px #0ea5e9" }}
            ref={headlineSplitRef}
          >
            طعام البحر
          </span>
          <span
            className="block"
            style={{
              background: "linear-gradient(90deg, #38bdf8, #0ea5e9, #7dd3fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              WebkitTextStroke: "0.5px #fff",
            }}
            ref={headlineRef}
          >
            على مائدتك
          </span>
        </h1>

        <p
          ref={sublineRef}
          data-gsap="hero-subline"
          className="text-white/70 text-md md:text-xl leading-loose mb-10 max-w-2xl mx-auto font-cairo font-light"
        >
          نقدم لكم أشهى وأطيب المأكولات البحرية الطازجة، مباشرة من البحر إلى
          مائدتكم، بأسلوب راقٍ وإبداعي لا مثيل له
        </p>

        <HeroCta />

        <div className="mt-16 mb-6 flex items-center justify-center gap-10 md:gap-16">
          {heroStats.map((stat, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) statsRef.current[i] = el;
              }}
              data-gsap="hero-stat"
              className="text-center"
            >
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

      <div
        ref={indicatorRef}
        data-gsap="hero-scroll"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <Waves className="w-5 h-5 text-sky-400/50 animate-pulse" />
        <div className="animate-bounce mt-1">
          <ChevronDown className="w-4 h-4 text-white/35" />
        </div>
      </div>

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
