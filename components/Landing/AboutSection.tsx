"use client";

import { useRef } from "react";
import { Waves, Award, Leaf, Clock, ChefHat } from "lucide-react";
import Image from "next/image";

const values = [
  {
    icon: Leaf,
    title: "طازج يومياً",
    desc: "نختار أجود المأكولات البحرية الطازجة يومياً مباشرة من الصيادين",
  },
  {
    icon: ChefHat,
    title: "طهاة محترفون",
    desc: "فريق من الطهاة ذوي الخبرة يعدّون كل طبق بشغف وإتقان لا مثيل له",
  },
  {
    icon: Award,
    title: "جودة لا تُضاهى",
    desc: "نلتزم بأعلى معايير الجودة في كل ما نقدمه لضمان تجربة استثنائية",
  },
  {
    icon: Clock,
    title: "خدمة متميزة",
    desc: "نحرص على راحتكم وسعادتكم في كل لحظة من تجربة تناول الطعام",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-gsap="about-section"
      className="relative bg-white overflow-hidden py-24 md:py-32"
      dir="rtl"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-50 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-50/60 translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sky-200 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          <div data-gsap="about-image" className="relative order-2 lg:order-1">
            <div
              className="absolute -top-6 -right-6 w-full h-full rounded-3xl border-2 border-sky-200/70"
              style={{ zIndex: 0 }}
            />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-sky-900/10"
              style={{ zIndex: 1 }}
            >
              <Image
                src="/about-bg.jpg"
                alt="مطعم بحرية"
                width={700}
                height={520}
                className="w-full h-[420px] md:h-[520px] object-cover"
                style={{ width: "100%", height: "auto" }}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/30 via-transparent to-transparent" />
            </div>

            <div
              data-gsap="about-badge"
              className="absolute -bottom-6 -left-6 z-10 bg-white rounded-2xl shadow-xl shadow-sky-100 border border-sky-100 px-6 py-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-300/40">
                <Waves className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold font-amiri text-sky-600 leading-none">
                  +١٠
                </div>
                <div className="text-xs text-slate-400 mt-0.5 font-cairo">
                  سنوات من الخبرة
                </div>
              </div>
            </div>

            <div
              className="absolute top-6 -left-4 z-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white px-4 py-3 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[
                  "bg-sky-400",
                  "bg-blue-500",
                  "bg-sky-300",
                ].map((color, i) => (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-full ${color} border-2 border-white`}
                  />
                ))}
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-700 font-cairo">
                  +٥٠٠٠ عميل سعيد
                </div>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div data-gsap="about-content" className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span className="text-sky-600 text-sm font-medium font-cairo tracking-wider">
                من نحن
              </span>
            </div>

            <h2
              data-gsap="about-headline"
              className="font-amiri text-slate-900 leading-snug mb-6"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
            >
              قصة{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #0ea5e9, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                بحرية
              </span>
              <br />
              <span className="text-slate-500" style={{ fontSize: "0.65em" }}>
                من قلب البحر إلى مائدتكم
              </span>
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-transparent mb-7 mr-0" />

            <p
              data-gsap="about-text"
              className="text-slate-500 text-base md:text-lg leading-relaxed mb-4 font-cairo font-light"
            >
              وُلدت بحرية من شغف عميق بعالم البحر وخيراته. نؤمن بأن كل وجبة
              هي تجربة متكاملة تبدأ باختيار أجود المأكولات الطازجة وتنتهي
              بابتسامة رضا على وجه كل ضيف.
            </p>

            <p
              className="text-slate-400 text-base leading-relaxed mb-10 font-cairo font-light"
            >
              نجمع بين الأصالة والحداثة في كل طبق نقدمه، حاملين معنا عبق
              البحر وروح الضيافة العربية الأصيلة.
            </p>

            <div
              data-gsap="about-values"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <div
                    key={i}
                    className="group flex items-start gap-4 p-4 rounded-2xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/50 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 group-hover:from-sky-400 group-hover:to-blue-500 flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
                      <Icon className="w-4.5 h-4.5 text-sky-500 group-hover:text-white transition-colors duration-300" style={{ width: "1.125rem", height: "1.125rem" }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm mb-1 font-cairo">
                        {value.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed font-cairo">
                        {value.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <a
                href="#menu"
                className="px-7 py-3.5 rounded-2xl font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sky-400/30 font-cairo"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)" }}
              >
                اكتشف قائمتنا
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-2xl font-semibold text-sky-600 text-sm border border-sky-200 hover:border-sky-400 hover:bg-sky-50 transition-all duration-300 font-cairo"
              >
                تواصل معنا
              </a>
            </div>
          </div>
        </div>

        <div
          data-gsap="about-stats"
          className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: "+٢٠٠", label: "طبق متنوع", sub: "في قائمتنا" },
            { number: "+١٠", label: "سنوات خبرة", sub: "في المطاعم" },
            { number: "+٥٠٠٠", label: "عميل راضٍ", sub: "شهرياً" },
            { number: "١٠٠٪", label: "طازج", sub: "كل يوم" },
          ].map((stat, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl p-6 text-center border border-slate-100 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-100/60 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="text-3xl md:text-4xl font-bold font-amiri text-sky-500 mb-1">
                  {stat.number}
                </div>
                <div className="text-slate-700 font-semibold text-sm font-cairo">
                  {stat.label}
                </div>
                <div className="text-slate-400 text-xs mt-0.5 font-cairo">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
