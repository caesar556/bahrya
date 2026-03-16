import Image from "next/image";

interface MenuImageBandProps {
  imageRef: React.RefObject<HTMLDivElement | null>;
}

export default function MenuImageBand({ imageRef }: MenuImageBandProps) {
  return (
    <div ref={imageRef} className="relative rounded-3xl overflow-hidden opacity-0 mb-20" style={{ height: "clamp(280px, 45vw, 520px)" }}>
      <Image
        src="/about-bg.jpg"
        alt="مأكولات بحرية بحرية"
        fill
        className="object-cover object-center scale-105"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-slate-900/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-sky-900/20 via-transparent to-sky-900/20" />

      <div className="absolute inset-0 flex items-end p-8 md:p-12">
        <div className="flex items-end justify-between w-full">
          <p className="font-amiri text-white/90 text-xl md:text-3xl leading-snug max-w-xs">
            نكهة البحر
            <br />
            <span className="text-sky-300">على مائدتك</span>
          </p>

          <div className="hidden md:flex flex-col items-end gap-1 text-right">
            <span className="font-cairo text-white/50 text-xs tracking-widest uppercase">Since</span>
            <span className="font-amiri text-white text-3xl">١٩٧٩</span>
          </div>
        </div>
      </div>

      <div className="absolute top-6 right-6 md:top-8 md:right-8">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-cairo text-white text-xs">طازج يومياً</span>
        </div>
      </div>
    </div>
  );
}
