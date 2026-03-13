import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { slides } from "@/constants/constant";
import Image from "next/image";

export default function GallerySection() {
  return (
    <section>
      <Carousel className="w-full h-full border-6 border-red-700">
        <CarouselContent dir="rtl" >
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full h-[650px]">
                <Image
                  src={slide.image}
                  alt="gym"
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute left-20 top-1/2 -translate-y-1/2 text-white max-w-lg">
                  <p className="tracking-[3px] text-sm text-gray-300">
                    {slide.subtitle}
                  </p>

                  <h1 className="text-6xl font-bold text-yellow-400 mt-2">
                    {slide.title}
                  </h1>

                  <p className="mt-4 text-gray-200 leading-relaxed">
                    {slide.desc}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-6" />
        <CarouselNext className="right-6" />
      </Carousel>
    </section>
  );
}
