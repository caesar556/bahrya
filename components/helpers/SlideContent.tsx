import { Waves } from "lucide-react";

type Props = {
  subtitle: string;
  title: string;
  desc: string;
};

export default function SlideContent({ subtitle, title, desc }: Props) {
  return (
    <div className="absolute inset-0 flex items-end pb-16 md:pb-24 px-8 md:px-24">
      <div className="max-w-xl backdrop-blur-md bg-black/20 p-6 rounded-2xl border border-white/10">
        <div className="flex items-center gap-2 mb-3 text-sky-300">
          <Waves size={18} />
          <p className="text-xs tracking-[3px] uppercase">{subtitle}</p>
        </div>

        <h3 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
          {title}
        </h3>

        <p className="text-white/70 text-sm md:text-base leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}
