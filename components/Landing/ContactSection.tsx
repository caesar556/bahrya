"use client";

import Lottie from "lottie-react";
import animationData from "@/public/animation/Chef cooking fish.json";
import { Card, CardContent } from "@/components/ui/card";
import ContactHeader from "./contact/ContactHeader";
import { contactItems, socialLinks } from "@/constants/constant";
import ContactItem from "./contact/ContactItem";
import SocialButton from "./contact/SocialButton";

export default function ContactSection() {
  return (
    <section
      id="contact"
      dir="rtl"
      className="py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-sky-50"
    >
      <div className="max-w-6xl mx-auto">
        <ContactHeader />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center bg-gray-200 rounded-lg py-4 shadow-lg">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-sky-100/60 blur-2xl scale-110" />
              <div className="relative w-64 md:w-80">
                <Lottie animationData={animationData} loop autoplay />
              </div>
            </div>
          </div>

          <Card className="rounded-3xl border-sky-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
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
    </section>
  );
}
