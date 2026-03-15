"use client";
import { animateText } from "@/animations/textAnimation";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

export default function ContactHeader() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const splitRef = useRef<HTMLParagraphElement | null>(null);
  useGSAP(() => {
    animateText({
      titleRef,
      subtitleRef,
      splitRef,
    });
  });
  return (
    <div className="text-center mb-16">
      <span
        ref={subtitleRef}
        className="inline-block text-sky-600 font-medium text-sm mb-4 font-cairo"
      >
        تواصل معنا
      </span>

      <h2
        ref={titleRef}
        className="font-amiri text-4xl md:text-5xl text-slate-900 mb-4 leading-snug"
      >
        نحن هنا من أجلك
      </h2>

      <p
        ref={splitRef}
        className="text-slate-500 font-cairo leading-relaxed max-w-lg mx-auto"
      >
        يسعدنا الإجابة على استفساراتكم وطلبات التعاون عبر أي من القنوات التالية.
      </p>
    </div>
  );
}
