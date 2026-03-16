"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

import { SlideProps } from "@/types/slider";
import { gallerySlideAnimation } from "@/animations/galleryAnimation";

function SlideContent({
  subtitle,
  title,
  desc,
}: Omit<SlideProps, "image" | "priority">) {
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);

  useGSAP(() => {
    const cleanup = gallerySlideAnimation({ subtitleRef, titleRef, descRef });
    return cleanup;
  });

  return (
    <div
      className="absolute inset-0 flex items-end pb-16 md:pb-20 px-8 md:px-20"
      dir="rtl"
    >
      <div className="max-w-lg">
        <p
          ref={subtitleRef}
          className="font-cairo text-xs md:text-sm tracking-widest text-sky-300 uppercase mb-3"
        >
          {subtitle}
        </p>
        <h3
          ref={titleRef}
          className="font-amiri text-4xl md:text-6xl font-bold mb-4 leading-tight"
          style={{
            background: "linear-gradient(90deg, #ffffff, #7dd3fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {title}
        </h3>
        <p
          ref={descRef}
          className="font-cairo text-sm md:text-base text-white/75 leading-relaxed max-w-sm"
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function GallerySlide({
  image,
  subtitle,
  title,
  desc,
  priority = false,
}: SlideProps) {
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
