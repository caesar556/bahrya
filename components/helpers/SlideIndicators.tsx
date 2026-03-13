import { cn } from "@/lib/utils";

type Props = {
  total: number;
  current: number;
};

export default function SlideIndicators({ total, current }: Props) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "transition-all duration-300 rounded-full",
            i === current
              ? "w-8 h-2 bg-sky-400"
              : "w-2 h-2 bg-white/40"
          )}
        />
      ))}
    </div>
  );
}