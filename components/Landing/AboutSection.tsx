"use client";

import { useRef } from "react";
import Image from "next/image";
import { Waves } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { aboutValues, aboutStats } from "@/constants/constant";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="about" ref={sectionRef} dir="rtl" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/about-bg.jpg"
                alt="مطعم بحرية"
                width={700}
                height={520}
                className="w-full h-[450px] object-cover"
                priority
              />
            </div>

            <Card className="absolute -bottom-6 -left-6 shadow-lg border">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center">
                  <Waves className="w-5 h-5 text-white" />
                </div>

                <div>
                  <div className="text-xl font-bold text-sky-600 font-amiri">
                    +٤٥
                  </div>
                  <div className="text-xs text-muted-foreground font-cairo">
                    سنوات خبرة
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-sky-600 font-medium text-sm mb-4 font-cairo">
              من نحن
            </span>

            <h2 className="font-amiri text-4xl md:text-5xl text-slate-900 mb-6 leading-snug">
              قصة بحرية
              <br />
              <span className="text-slate-400 text-2xl">
                من قلب البحر إلى مائدتكم
              </span>
            </h2>

            <p className="text-slate-500 leading-relaxed mb-4 font-cairo">
              بدأت قصة بحرية مع عائلة الردادي في أواخر السبعينات، حين كانوا
              يصطادون الأسماك بأنفسهم ويقدمون صيدهم اليومي الطازج. ومن هذا
              الارتباط العميق بالبحر نشأت قيم الجودة والصدق التي تميز بحرية.
            </p>

            <p className="text-slate-400 leading-relaxed mb-10 font-cairo">
              واليوم، وبعد أكثر من 45 عاماً، أصبحت بحرية سلسلة مطاعم رائدة في
              المأكولات البحرية تضم أكثر من 18 فرعاً في أنحاء المملكة العربية
              السعودية، مع التزام دائم بالجودة والاستدامة.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-4">
              {aboutValues.map((value, i) => {
                const Icon = value.icon;

                return (
                  <Card
                    key={i}
                    className="group border hover:border-sky-200 hover:shadow-md transition"
                  >
                    <CardContent className="flex gap-4 p-5">
                      <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center group-hover:bg-sky-500 transition">
                        <Icon className="w-5 h-5 text-sky-500 group-hover:text-white transition" />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm mb-1 font-cairo">
                          {value.title}
                        </h3>

                        <p className="text-xs text-muted-foreground font-cairo leading-relaxed">
                          {value.desc}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">
              <a
                href="#gallery"
                className="bg-sky-500 hover:bg-sky-600 text-white px-7 py-3 rounded-xl text-sm font-semibold transition"
              >
                اكتشف قائمتنا
              </a>

              <a
                href="#contact"
                className="border border-sky-200 text-sky-600 px-7 py-3 rounded-xl text-sm font-semibold hover:bg-sky-50 transition"
              >
                تواصل معنا
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
          {aboutStats.map((stat, i) => (
            <Card
              key={i}
              className="text-center border hover:border-sky-200 hover:shadow-md transition"
            >
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-sky-500 font-amiri mb-1">
                  {stat.number}
                </div>

                <div className="text-sm text-muted-foreground font-cairo">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
