"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import animationData from "@/public/animation/Chef cooking fish.json";
import { Card, CardContent } from "@/components/ui/card";
import ContactHeader from "./contact/ContactHeader";
import { contactItems, socialLinks } from "@/constants/constant";
import ContactItem from "./contact/ContactItem";
import SocialButton from "./contact/SocialButton";
import { contactAnimation } from "@/animations/contactAnimation";

const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
  loading: () => (
    <div className="w-64 md:w-80 h-64 md:h-80 bg-sky-100/30 rounded-3xl animate-pulse" />
  ),
});

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lottieRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const cleanup = contactAnimation({ sectionRef, lottieRef, cardRef });
    return cleanup;
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      dir="rtl"
      className="py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-sky-50"
    >
      <div className="max-w-6xl mx-auto">
        <ContactHeader />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            ref={lottieRef}
            className="flex justify-center bg-gray-200 rounded-lg py-4 shadow-lg will-change-[transform,opacity,filter]"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-sky-100/60 blur-2xl scale-110" />
              <div className="relative w-64 md:w-80">
                <Lottie animationData={animationData} loop autoplay />
              </div>
            </div>
          </div>

          <div ref={cardRef}>
            <Card className="rounded-3xl border-sky-100 shadow-lg active:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 space-y-2">
                {contactItems.map((item) => (
                  <ContactItem key={item.label} {...item} />
                ))}

                <div className="pt-6 border-t border-sky-100">
                  <p className="text-xs text-muted-foreground font-cairo mb-4">
                    تابعنا على
                  </p>

                  <div className="flex gap-3 flex-wrap">
                    {socialLinks.map((social) => (
                      <SocialButton key={social.name} {...social} />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
