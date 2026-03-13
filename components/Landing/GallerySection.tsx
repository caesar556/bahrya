"use client";

import { useState, useCallback } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { slides } from "@/constants/constant";

import GallerySectionHeader from "./gallery/GallerySectionHeader";
import GallerySlide from "./gallery/GallerySlide";
import GalleryNavButtons from "./gallery/GalleryNavButtons";

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const onApiChange = useCallback((api: CarouselApi) => {
    if (!api) return;
    api.on("select", () => {
      setCurrentIndex(api.selectedScrollSnap());
    });
  }, []);

  return (
    <section id="gallery" dir="rtl" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <GallerySectionHeader />
      </div>

      <div className="mt-12">
        <Carousel
          setApi={onApiChange}
          opts={{ loop: true, direction: "rtl" }}
        >
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <GallerySlide {...slide} priority={index === 0} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <GalleryNavButtons total={slides.length} current={currentIndex} />
        </Carousel>
      </div>
    </section>
  );
}
