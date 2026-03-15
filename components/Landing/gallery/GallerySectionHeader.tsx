"use client";
import { useGSAP } from "@gsap/react";
import { Waves } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";

export default function GallerySectionHeader() {
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLHeadingElement | null>(null);

  return (
    <div className="text-center">
      <span
        ref={titleRef}
        className="inline-flex items-center gap-2 text-sky-500 font-cairo font-medium text-sm tracking-wider mb-4"
      >
        <Waves className="w-4 h-4" />
        معرض الصور
      </span>
      <h2
        ref={subtitleRef}
        className="font-amiri text-4xl md:text-5xl text-slate-900 leading-snug"
      >
        لحظات من <span className="text-sky-500">بحرية</span>
      </h2>
    </div>
  );
}
