import Image from "next/image";
import SlideContent from "./SlideContent";

type Props = {
  slide: {
    image: string;
    title: string;
    subtitle: string;
    desc: string;
  };
  priority?: boolean;
};

export default function GallerySlide({ slide, priority }: Props) {
  return (
    <div className="relative w-full h-[520px] md:h-[650px] overflow-hidden">
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        priority={priority}
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      <SlideContent
        subtitle={slide.subtitle}
        title={slide.title}
        desc={slide.desc}
      />
    </div>
  );
}
