"use client";

import { ChevronRight, ChevronLeft } from "lucide-react";
import { useCarousel } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { SlideNavProps } from "@/types/slider";

function SlideDots({ total, current }: SlideNavProps) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "block rounded-full transition-all duration-300",
            i === current ? "w-6 h-2 bg-sky-400" : "w-2 h-2 bg-white/40",
          )}
        />
      ))}
    </div>
  );
}

export default function GalleryNavButtons({ total, current }: SlideNavProps) {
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
              : "opacity-30 text-white/50 cursor-not-allowed",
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
              : "opacity-30 text-white/50 cursor-not-allowed",
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
