"use client";

import Lottie from "lottie-react";
import animationData from "@/public/animation/Chef cooking fish.json";
import {
  Phone,
  Globe,
  Mail,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// ─── Data ────────────────────────────────────────────────────────────────────

const contactItems = [
  {
    icon: Phone,
    label: "الهاتف",
    value: "+20 109 900 2416",
    href: "tel:+201099002416",
  },
  {
    icon: Globe,
    label: "الموقع الإلكتروني",
    value: "www.bahrya.com",
    href: "https://www.bahrya.com",
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@bahrya.com",
    href: "mailto:info@bahrya.com",
  },
  {
    icon: MapPin,
    label: "الموقع",
    value: "المملكة العربية السعودية",
    href: null,
  },
];

const socialLinks = [
  { icon: Linkedin,      href: "#", label: "LinkedIn"    },
  { icon: Instagram,     href: "#", label: "Instagram"   },
  { icon: Facebook,      href: "#", label: "Facebook"    },
  { icon: MessageCircle, href: "#", label: "WhatsApp"    },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <div className="text-center mb-16">
      <span className="inline-block text-sky-600 font-medium text-sm mb-4 font-cairo">
        تواصل معنا
      </span>

      <h2 className="font-amiri text-4xl md:text-5xl text-slate-900 mb-4 leading-snug">
        نحن هنا من أجلك
      </h2>

      <p className="text-slate-500 font-cairo leading-relaxed max-w-lg mx-auto">
        يسعدنا الإجابة على استفساراتكم وطلبات التعاون عبر أي من القنوات التالية.
      </p>

      <div className="mt-6 flex justify-center gap-2">
        <span className="h-1 w-12 rounded-full bg-sky-500" />
        <span className="h-1 w-4 rounded-full bg-sky-200" />
        <span className="h-1 w-2 rounded-full bg-sky-100" />
      </div>
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: (typeof contactItems)[number]) {
  const inner = (
    <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-sky-50 transition group">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 group-hover:bg-sky-500 transition">
        <Icon className="h-5 w-5 text-sky-500 group-hover:text-white transition" />
      </div>

      <div>
        <p className="text-xs text-muted-foreground font-cairo mb-0.5">{label}</p>
        <p className="text-slate-800 font-semibold font-cairo">{value}</p>
      </div>
    </div>
  );

  if (!href) return inner;

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
    >
      {inner}
    </a>
  );
}

function SocialButton({
  icon: Icon,
  href,
  label,
}: (typeof socialLinks)[number]) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 text-sky-500 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function ContactSection() {
  return (
    <section
      id="contact"
      dir="rtl"
      className="py-24 px-6 bg-gradient-to-b from-sky-50 via-white to-sky-50"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Lottie Animation */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-sky-100/60 blur-2xl scale-110" />
              <div className="relative w-64 md:w-80">
                <Lottie animationData={animationData} loop autoplay />
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <Card className="rounded-3xl border-sky-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 space-y-2">
              {/* Contact Items */}
              {contactItems.map((item) => (
                <ContactItem key={item.label} {...item} />
              ))}

              {/* Divider */}
              <div className="pt-6 border-t border-sky-100">
                <p className="text-xs text-muted-foreground font-cairo mb-4">
                  تابعنا على
                </p>

                <div className="flex gap-3 flex-wrap">
                  {socialLinks.map((social) => (
                    <SocialButton key={social.label} {...social} />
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
