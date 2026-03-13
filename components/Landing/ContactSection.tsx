"use client";

import Lottie from "lottie-react";
import animationData from "@/public/animation/Chef cooking fish.json";
import {
  Phone,
  Globe,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

const contactItems = [
  {
    icon: Phone,
    label: "الهاتف",
    value: "+20 109 900 2416",
    href: "tel:+201099002416",
    color: "from-sky-500 to-cyan-400",
  },
  {
    icon: Globe,
    label: "الموقع الإلكتروني",
    value: "www.bahrya.com",
    href: "https://www.bahrya.com",
    color: "from-blue-500 to-indigo-400",
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@bahrya.com",
    href: "mailto:info@bahrya.com",
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: MapPin,
    label: "الموقع",
    value: "المملكة العربية السعودية",
    href: null,
    color: "from-rose-500 to-orange-400",
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn",
    color: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
  },
  {
    icon: Instagram,
    href: "#",
    label: "Instagram",
    color: "hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400 hover:border-pink-500",
  },
  {
    icon: Facebook,
    href: "#",
    label: "Facebook",
    color: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    icon: MessageCircle,
    href: "#",
    label: "WhatsApp",
    color: "hover:bg-[#25D366] hover:border-[#25D366]",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 py-28 px-6"
    >
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[800px] rounded-full bg-cyan-400/5 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-medium mb-4 tracking-wide">
            تواصل معنا
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            نحن هنا من أجلك
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            يسعدنا الإجابة على استفساراتكم وطلبات التعاون. تواصل معنا عبر أي
            من القنوات التالية.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="h-1 w-12 rounded-full bg-sky-500" />
            <span className="h-1 w-4 rounded-full bg-sky-500/40" />
            <span className="h-1 w-2 rounded-full bg-sky-500/20" />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Lottie + decorative card */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/20 to-blue-500/20 blur-2xl scale-110" />
              <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex justify-center">
                <div className="w-64 md:w-72">
                  <Lottie animationData={animationData} loop autoplay />
                </div>
              </div>
            </div>

            {/* Tagline card */}
            <div className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center">
              <p className="text-sky-300 text-lg font-semibold mb-1">
                +١٨ فرع في المملكة
              </p>
              <p className="text-slate-400 text-sm">
                نستقبلكم في جميع فروعنا على مدار الأسبوع
              </p>
            </div>
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div
                  key={item.label}
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm px-6 py-5 transition-all duration-300 hover:border-sky-500/40 hover:bg-white/10 hover:shadow-lg hover:shadow-sky-500/10"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-500 mb-0.5 font-medium uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-white font-semibold text-base truncate">
                      {item.value}
                    </p>
                  </div>
                  {item.href && (
                    <ArrowLeft className="h-4 w-4 text-slate-600 group-hover:text-sky-400 group-hover:-translate-x-1 transition-all duration-300 shrink-0" />
                  )}
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            {/* Social Links */}
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm px-6 py-5">
              <p className="text-xs text-slate-500 mb-4 font-medium uppercase tracking-wider">
                تابعنا على
              </p>
              <div className="flex gap-3 flex-wrap">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-all duration-300 hover:text-white hover:scale-110 hover:shadow-lg ${social.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
