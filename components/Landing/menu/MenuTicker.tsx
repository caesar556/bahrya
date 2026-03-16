import { menuScrollWords } from "@/constants/constant";

export default function MenuTicker() {
  const doubled = [...menuScrollWords, ...menuScrollWords];

  return (
    <div className="relative overflow-hidden py-5 bg-sky-50 border-y border-sky-100 mb-0">
      <div className="flex animate-marquee gap-8 whitespace-nowrap">
        {doubled.map((word, i) => (
          <span
            key={i}
            className={`shrink-0 font-amiri text-lg select-none ${
              word === "·" ? "text-sky-300" : "text-slate-400 hover:text-sky-500 transition-colors duration-300 cursor-default"
            }`}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-sky-50 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-sky-50 to-transparent pointer-events-none z-10" />
    </div>
  );
}
