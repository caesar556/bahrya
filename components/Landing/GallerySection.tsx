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
    <section id="gallery" dir="rtl" className="bg-white">
      <div className="mt-12">
        <div className="mb-8">
          <GallerySectionHeader />
        </div>
        <Carousel setApi={onApiChange} opts={{ loop: true, direction: "rtl" }}>
          {/* Top wave — blends white section into the dark image */}
          <div className="absolute top-0 left-0 w-full z-10 overflow-hidden leading-none pointer-events-none">
            <svg
              viewBox="0 0 1440 60"
              preserveAspectRatio="none"
              className="w-full h-8 md:h-12"
              fill="white"
            >
              <path d="M0,0 C400,55 1040,5 1440,40 L1440,0 Z" />
            </svg>
          </div>

          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <GallerySlide {...slide} priority={index === 0} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <GalleryNavButtons total={slides.length} current={currentIndex} />
          <div className="absolute bottom-0 left-0 w-full  overflow-hidden leading-none">
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="w-full h-14 md:h-18"
              fill="white"
            >
              <path d="M0,80 C360,0 1080,80 1440,20 L1440,80 Z" />
            </svg>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
