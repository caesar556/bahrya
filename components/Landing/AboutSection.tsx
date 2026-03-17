"use client";

import { useRef } from "react";
import Image from "next/image";
import { Waves } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { aboutValues } from "@/constants/constant";
import AboutStats from "../common/AboutStats";
import { aboutAnimation } from "@/animations/aboutAnimation";
import { useGSAP } from "@gsap/react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const imageRef = useRef<HTMLImageElement>(null);

  const badgeRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const sublineFirstRef = useRef<HTMLParagraphElement>(null);
  const sublineSecondRef = useRef<HTMLParagraphElement>(null);

  const valuesRef = useRef<HTMLElement[]>([]);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const cleanup = aboutAnimation({
      sectionRef,
      imageRef,
      badgeRef,
      headlineRef,
      sublineFirstRef,
      sublineSecondRef,
      valuesRef,
      buttonsRef,
      statsRef,
    });
    return cleanup;
  });

  return (
    <section id="about" ref={sectionRef} dir="rtl" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/gallery1.jpg"
                ref={imageRef}
                alt="مطعم بحرية"
                width={700}
                height={520}
                className="w-full h-[450px] object-cover"
                loading="lazy"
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

          <div>
            <span
              ref={badgeRef}
              className="inline-block text-sky-600 font-medium text-sm mb-4 font-cairo"
            >
              من نحن
            </span>

            <h2
              ref={headlineRef}
              className="font-amiri text-4xl md:text-5xl text-slate-900 mb-6 leading-snug"
            >
              قصة بحرية
              <br />
              <span className="text-slate-400 text-2xl">
                من قلب البحر إلى مائدتكم
              </span>
            </h2>

            <p
              ref={sublineFirstRef}
              className="text-slate-500 leading-relaxed mb-4 font-cairo"
            >
              بدأت قصة بحرية مع عائلة الردادي في أواخر السبعينات، حين كانوا
              يصطادون الأسماك بأنفسهم ويقدمون صيدهم اليومي الطازج. ومن هذا
              الارتباط العميق بالبحر نشأت قيم الجودة والصدق التي تميز بحرية.
            </p>

            <p
              ref={sublineSecondRef}
              className="text-slate-400 leading-relaxed mb-10 font-cairo"
            >
              واليوم، وبعد أكثر من 45 عاماً، أصبحت بحرية سلسلة مطاعم رائدة في
              المأكولات البحرية تضم أكثر من 18 فرعاً في أنحاء المملكة العربية
              السعودية، مع التزام دائم بالجودة والاستدامة.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {aboutValues.map((value, i) => {
                const Icon = value.icon;

                return (
                  <div
                    key={i}
                    ref={(el) => {
                      if (el) valuesRef.current[i] = el;
                    }}
                  >
                    <Card className="group border hover:border-sky-200 hover:shadow-md transition h-full">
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
                  </div>
                );
              })}
            </div>

            <div ref={buttonsRef} className="flex gap-4 mt-10">
              <a
                href="#gallery"
                className="bg-sky-500 active:bg-sky-600 text-white px-7 py-3 rounded-xl text-sm font-semibold transition duration-300"
              >
                اكتشف قائمتنا
              </a>

              <a
                href="#contact"
                className="border border-sky-200 text-sky-600 px-7 py-3 rounded-xl text-sm font-semibold active:bg-sky-50 transition duration-300"
              >
                تواصل معنا
              </a>
            </div>
          </div>
        </div>

        <AboutStats statsRef={statsRef} />
      </div>
    </section>
  );
}
