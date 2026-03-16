import { menuScrollWords } from "@/constants/constant";

export default function MenuTicker() {
  const doubled = [...menuScrollWords, ...menuScrollWords];

  return (
    <div className="relative overflow-hidden py-4 bg-sky-600">
      <div className="flex animate-marquee gap-10 whitespace-nowrap">
        {doubled.map((word, i) => (
          <span
            key={i}
            className={`shrink-0 font-amiri text-base select-none ${
              word === "·"
                ? "text-sky-300/60"
                : "text-white/70 hover:text-white transition-colors duration-300 cursor-default"
            }`}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-sky-600 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-sky-600 to-transparent pointer-events-none z-10" />
    </div>
  );
}
