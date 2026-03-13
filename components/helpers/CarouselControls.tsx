import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "@/components/ui/carousel";
import SlideIndicators from "./SlideIndicators";
import { cn } from "@/lib/utils";

type Props = {
  total: number;
  current: number;
};

export default function CarouselControls({ total, current }: Props) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } =
    useCarousel();

  return (
    <div className="absolute bottom-8 left-10 flex items-center gap-4 z-20">
      <SlideIndicators total={total} current={current} />

      <div className="flex gap-2">
        <button
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition",
            canScrollPrev
              ? "bg-white/10 hover:bg-sky-500 border-white/20"
              : "opacity-30",
          )}
        >
          <ChevronRight size={18} />
        </button>

        <button
          onClick={scrollNext}
          disabled={!canScrollNext}
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition",
            canScrollNext
              ? "bg-white/10 hover:bg-sky-500 border-white/20"
              : "opacity-30",
          )}
        >
          <ChevronLeft size={18} />
        </button>
      </div>
    </div>
  );
}
