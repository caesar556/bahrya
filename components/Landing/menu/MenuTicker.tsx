"use client";

import { menuScrollWords } from "@/constants/constant";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export default function MenuTicker() {
  const doubled = [...menuScrollWords, ...menuScrollWords];

  return (
    <Card className="relative overflow-hidden py-6 bg-gradient-to-r from-sky-500/80 via-sky-600 to-cyan-600 shadow-xl  rounded-none">
      <div className="flex animate-marquee gap-12 whitespace-nowrap">
        {doubled.map((word, i) => (
          <span
            key={i}
            className={cn(
              "shrink-0 font-amiri text-lg select-none transition-colors duration-300 animate-wave",
              word === "·"
                ? "text-cyan-200/60"
                : "text-white/80 hover:text-white cursor-default",
            )}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-sky-600/90 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-sky-600/90 to-transparent pointer-events-none z-10" />

      <style jsx>{`
        @keyframes wave {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        .animate-wave {
          display: inline-block;
          animation: wave 1.5s ease-in-out infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          display: inline-flex;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </Card>
  );
}
