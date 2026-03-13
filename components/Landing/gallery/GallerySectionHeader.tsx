import { Waves } from "lucide-react";

export default function GallerySectionHeader() {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 text-sky-500 font-cairo font-medium text-sm tracking-wider mb-4">
        <Waves className="w-4 h-4" />
        معرض الصور
      </span>
      <h2 className="font-amiri text-4xl md:text-5xl text-slate-900 leading-snug">
        لحظات من <span className="text-sky-500">بحرية</span>
      </h2>
    </div>
  );
}
