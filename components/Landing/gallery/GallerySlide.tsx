import Image from "next/image";

type SlideProps = {
  image: string;
  subtitle: string;
  title: string;
  desc: string;
  priority?: boolean;
};

function SlideContent({ subtitle, title, desc }: Omit<SlideProps, "image" | "priority">) {
  return (
    <div
      className="absolute inset-0 flex items-end pb-16 md:pb-20 px-8 md:px-20"
      dir="rtl"
    >
      <div className="max-w-lg">
        <p className="font-cairo text-xs md:text-sm tracking-widest text-sky-300 uppercase mb-3">
          {subtitle}
        </p>
        <h3
          className="font-amiri text-4xl md:text-6xl font-bold mb-4 leading-tight"
          style={{
            background: "linear-gradient(90deg, #ffffff, #7dd3fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {title}
        </h3>
        <p className="font-cairo text-sm md:text-base text-white/75 leading-relaxed max-w-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function GallerySlide({ image, subtitle, title, desc, priority = false }: SlideProps) {
  return (
    <div className="relative w-full h-[500px] md:h-[640px] overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority={priority}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(2,18,50,0.88) 0%, rgba(3,50,110,0.45) 55%, rgba(0,0,0,0.1) 100%)",
        }}
      />

      <SlideContent subtitle={subtitle} title={title} desc={desc} />
    </div>
  );
}
