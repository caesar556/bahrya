"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Building2 } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  company,
  socialLinks,
  navLinks,
  contactItems,
  cities,
} from "@/constants/constant";
import { footerAnimation } from "@/animations/footerAnimation";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<(HTMLDivElement | null)[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cleanup = footerAnimation({ footerRef, logoRef, columnsRef, bottomRef });
    return cleanup;
  }, []);

  return (
    <footer
      ref={footerRef}
      dir="rtl"
      className="relative overflow-hidden bg-slate-50 border-t border-sky-100"
    >
      {/* subtle top accent line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

      {/* background glow blob */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-sky-400/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-10">
        {/* ── Logo ── */}
        <div ref={logoRef} className="flex justify-center mb-10">
          <Link href="/">
            <Image
              src="/logo-dark.svg"
              alt="شعار بحرية"
              width={80}
              height={80}
              className="opacity-80 hover:opacity-100 transition-opacity duration-300"
              loading="lazy"
            />
          </Link>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* ── Brand ── */}
          <div ref={(el) => { columnsRef.current[0] = el; }}>
            <h2 className="font-amiri text-2xl font-bold text-slate-800 mb-1">
              {company.name}
            </h2>
            <div className="h-0.5 w-10 bg-gradient-to-l from-sky-400 to-sky-600 rounded-full mb-4" />
            <p className="font-cairo text-sm text-slate-500 leading-relaxed max-w-xs">
              {company.description}
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="group flex items-center justify-center w-9 h-9 rounded-xl border border-sky-100 bg-white hover:border-sky-300 hover:bg-sky-50 shadow-sm transition-all duration-300"
                  >
                    <Icon
                      size={16}
                      className="text-slate-400 group-hover:text-sky-500 transition-colors duration-300"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div ref={(el) => { columnsRef.current[1] = el; }}>
            <h3 className="font-cairo font-semibold text-slate-700 text-sm mb-5 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-to-b from-sky-500 to-sky-300 inline-block" />
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="font-cairo text-sm text-slate-500 hover:text-sky-500 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="block w-1 h-1 rounded-full bg-sky-300 group-hover:bg-sky-500 transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Branches ── */}
          <div ref={(el) => { columnsRef.current[2] = el; }}>
            <h3 className="font-cairo font-semibold text-slate-700 text-sm mb-5 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-to-b from-sky-500 to-sky-300 inline-block" />
              <Building2 size={14} className="text-sky-500" />
              فروعنا
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {cities.map((city) => (
                <li
                  key={city}
                  className="font-cairo text-sm text-slate-500 flex items-center gap-1.5"
                >
                  <MapPin size={11} className="text-sky-400 flex-shrink-0" />
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div ref={(el) => { columnsRef.current[3] = el; }}>
            <h3 className="font-cairo font-semibold text-slate-700 text-sm mb-5 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-to-b from-sky-500 to-sky-300 inline-block" />
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-3 group">
                    <div className="mt-0.5 flex items-center justify-center w-7 h-7 rounded-lg bg-sky-50 border border-sky-100 flex-shrink-0 group-hover:bg-sky-100 group-hover:border-sky-200 transition-colors duration-200">
                      <Icon size={13} className="text-sky-500" />
                    </div>
                    <div>
                      <p className="font-cairo text-xs text-slate-400 mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-cairo text-sm text-slate-600 group-hover:text-sky-600 transition-colors duration-200">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <li key={i}>
                    {item.href ? (
                      <Link href={item.href}>{content}</Link>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ── Divider + Bottom bar ── */}
        <div ref={bottomRef}>
          <div className="mt-14 h-px bg-gradient-to-r from-transparent via-sky-200 to-transparent" />
          <div className="mt-6 flex items-center justify-center">
            <p className="font-cairo text-xs text-slate-400">
              © {year} {company.name}. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
