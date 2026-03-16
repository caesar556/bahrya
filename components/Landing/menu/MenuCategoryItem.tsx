import { menuCategories } from "@/constants/constant";

interface MenuCategoryItemProps {
  category: (typeof menuCategories)[number];
  index: number;
  itemRef: (el: HTMLDivElement | null) => void;
}

export default function MenuCategoryItem({
  category,
  itemRef,
}: MenuCategoryItemProps) {
  return (
    <div
      ref={itemRef}
      className="group relative border-b border-white/10 py-8 px-2 cursor-default opacity-0
                 flex items-start gap-6 hover:bg-white/5 transition-colors duration-500 rounded-xl px-6"
    >
      <span className="font-amiri text-4xl text-sky-800 group-hover:text-sky-500 transition-colors duration-500 select-none leading-none mt-1 shrink-0">
        {category.index}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-3 mb-3 flex-wrap">
          <h3 className="font-amiri text-2xl md:text-3xl text-white group-hover:text-sky-300 transition-colors duration-500">
            {category.title}
          </h3>
          <span className="font-cairo text-xs text-slate-600 group-hover:text-slate-500 tracking-wider uppercase transition-colors duration-500">
            {category.titleEn}
          </span>
        </div>

        <p className="font-cairo text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors duration-500 max-w-xl">
          {category.desc}
        </p>
      </div>

      <div className="shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
        <div className="w-8 h-8 rounded-full border border-sky-500/50 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-3.5 h-3.5 text-sky-400"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              d="M19 12H5M12 5l-7 7 7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
