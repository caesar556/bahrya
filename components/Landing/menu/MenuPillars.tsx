import { menuPillars } from "@/constants/constant";

interface MenuPillarsProps {
  pillarsRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuPillars({ pillarsRef }: MenuPillarsProps) {
  return (
    <div ref={pillarsRef} className="opacity-0">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {menuPillars.map((pillar, i) => (
          <div
            key={i}
            className={`group py-10 px-8 md:px-10 text-right
              ${i < menuPillars.length - 1 ? "md:border-l border-b md:border-b-0 border-slate-100" : ""}
            `}
          >
            <span className="font-amiri text-4xl text-sky-100 group-hover:text-sky-200 transition-colors duration-500 block mb-4 leading-none">
              {pillar.number}
            </span>

            <h3 className="font-amiri text-2xl text-slate-800 mb-3 group-hover:text-sky-600 transition-colors duration-500">
              {pillar.title}
            </h3>

            <div className="w-8 h-0.5 bg-sky-300 mr-0 mb-4 group-hover:w-16 transition-all duration-500" />

            <p className="font-cairo text-slate-400 text-sm leading-relaxed group-hover:text-slate-500 transition-colors duration-500">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
