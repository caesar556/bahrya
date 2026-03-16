import { menuHighlights } from "@/constants/constant";

export default function MenuMarquee() {
  const doubled = [...menuHighlights, ...menuHighlights];

  return (
    <div className="relative overflow-hidden py-8 border-y border-white/10 my-16">
      <div className="flex animate-marquee gap-12 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 shrink-0">
            <span className="font-amiri text-xl md:text-2xl text-slate-400 hover:text-sky-400 transition-colors duration-300 cursor-default">
              {item}
            </span>
            <span className="text-sky-700 text-sm select-none">✦</span>
          </span>
        ))}
      </div>

      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
    </div>
  );
}
