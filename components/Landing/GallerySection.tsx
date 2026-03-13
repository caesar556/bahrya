"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronRight, ChevronLeft, Waves } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
  type CarouselApi,
} from "@/components/ui/carousel";
import { slides } from "@/constants/constant";
import { cn } from "@/lib/utils";

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 text-sky-500 font-cairo font-medium text-sm tracking-wider mb-4">
        <Waves className="w-4 h-4" />
        معرض الصور
      </span>
      <h2 className="font-amiri text-4xl md:text-5xl text-slate-900 leading-snug">
        لحظات من <span className="text-sky-500">بحرية</span>
      </h2>
    </div>
  );
}

// ─── Slide Content ────────────────────────────────────────────────────────────

function SlideContent({
  subtitle,
  title,
  desc,
}: {
  subtitle: string;
  title: string;
  desc: string;
}) {
  return (
    <div
      className="absolute inset-0 flex items-end pb-16 md:pb-20 px-8 md:px-20"
      dir="rtl"
    >
      <div className="max-w-lg">
        <p className="font-cairo text-xs md:text-sm tracking-widest text-sky-300 uppercase mb-3">
          {subtitle}
        </p>
        <h3
          className="font-amiri text-4xl md:text-6xl font-bold text-white mb-4 leading-tight"
          style={{
            background: "linear-gradient(90deg, #ffffff, #7dd3fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {title}
        </h3>
        <p className="font-cairo text-sm md:text-base text-white/75 leading-relaxed max-w-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}

// ─── Slide Dots ───────────────────────────────────────────────────────────────

function SlideDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "block rounded-full transition-all duration-300",
            i === current ? "w-6 h-2 bg-sky-400" : "w-2 h-2 bg-white/40"
          )}
        />
      ))}
    </div>
  );
}

// ─── Nav Buttons (must be inside <Carousel> to access context) ────────────────

function NavButtons({ total, current }: { total: number; current: number }) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();

  return (
    <div className="absolute bottom-8 left-8 md:left-14 z-20 flex items-center gap-4">
      <SlideDots total={total} current={current} />

      <div className="flex gap-2 mr-2">
        <button
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          aria-label="السابق"
          className={cn(
            "w-9 h-9 rounded-full border border-white/30 flex items-center justify-center transition-all duration-200",
            canScrollPrev
              ? "bg-white/10 hover:bg-sky-500 hover:border-sky-500 text-white"
              : "opacity-30 text-white/50 cursor-not-allowed"
          )}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={scrollNext}
          disabled={!canScrollNext}
          aria-label="التالي"
          className={cn(
            "w-9 h-9 rounded-full border border-white/30 flex items-center justify-center transition-all duration-200",
            canScrollNext
              ? "bg-white/10 hover:bg-sky-500 hover:border-sky-500 text-white"
              : "opacity-30 text-white/50 cursor-not-allowed"
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const onApiChange = useCallback((api: CarouselApi) => {
    if (!api) return;
    api.on("select", () => {
      setCurrentIndex(api.selectedScrollSnap());
    });
  }, []);

  return (
    <section id="gallery" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader />
      </div>

      <div className="mt-12">
        <Carousel
          setApi={onApiChange}
          opts={{ loop: true, direction: "rtl" }}
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative w-full h-[500px] md:h-[640px] overflow-hidden">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(2,18,50,0.88) 0%, rgba(3,50,110,0.45) 55%, rgba(0,0,0,0.1) 100%)",
                    }}
                  />

                  <SlideContent {...slide} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <NavButtons total={slides.length} current={currentIndex} />
        </Carousel>
      </div>
    </section>
  );
}
