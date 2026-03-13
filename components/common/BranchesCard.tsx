"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { branches } from "@/constants/constant";
import {
  Clock,
  MapPin,
  Phone,
  Navigation,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

export default function BranchesCard() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <div data-gsap="branches-carousel" className="relative mb-12">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true, direction: "rtl" }}
        className="w-full"
      >
        <CarouselContent className="-ml-5">
          {branches.map((branch, i) => (
            <CarouselItem
              key={branch.id}
              className="pl-5 md:basis-1/2 lg:basis-1/3"
            >
              <Card
                data-gsap={`branch-card-${i}`}
                className="group overflow-hidden rounded-3xl border-0 shadow-md hover:shadow-2xl hover:shadow-sky-200/60 transition-all duration-300 hover:-translate-y-1.5 bg-white p-0 gap-0 ring-1 ring-sky-100 hover:ring-sky-300"
              >
                {/* ── blue gradient header ── */}
                <div
                  className="relative h-36 flex flex-col justify-end px-6 pb-5 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, #0369a1 0%, #0ea5e9 55%, #38bdf8 100%)",
                  }}
                >
                  <div className="absolute -top-8 -left-8 w-36 h-36 rounded-full bg-white/10" />
                  <div className="absolute -bottom-10 -right-6 w-32 h-32 rounded-full bg-sky-900/20" />
                  <div className="absolute top-3 right-5 w-16 h-16 rounded-full bg-white/5" />

                  <span
                    className="absolute top-2 left-4 font-amiri text-white/[0.12] font-bold select-none leading-none"
                    style={{ fontSize: "5.5rem" }}
                  >
                    {String(branch.id).padStart(2, "0")}
                  </span>

                  <CardHeader className="p-0 gap-1 relative z-10">
                    <CardTitle className="font-amiri text-white leading-none font-bold text-[2rem]">
                      {branch.city}
                    </CardTitle>
                    <p className="text-sky-100/75 text-xs font-cairo tracking-widest">
                      {branch.region}
                    </p>
                  </CardHeader>
                </div>

                {/* ── card body ── */}
                <CardContent className="px-6 pt-5 pb-4">
                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-sky-500 group-hover:border-sky-500 transition-colors duration-300">
                        <MapPin className="w-3.5 h-3.5 text-sky-500 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-slate-700 text-sm font-semibold font-cairo leading-snug">
                          {branch.district}
                        </p>
                        <p className="text-slate-400 text-xs font-cairo mt-0.5 leading-snug">
                          {branch.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:border-sky-500 transition-colors duration-300">
                        <Clock className="w-3.5 h-3.5 text-sky-500 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="text-slate-600 text-sm font-cairo">
                        {branch.hours}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:border-sky-500 transition-colors duration-300">
                        <Phone className="w-3.5 h-3.5 text-sky-500 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span
                        className="text-slate-600 text-sm font-cairo"
                        dir="ltr"
                      >
                        {branch.phone}
                      </span>
                    </div>
                  </div>
                </CardContent>

                {/* ── card footer ── */}
                <CardFooter className="px-6 py-4 bg-gradient-to-r from-sky-50 to-blue-50 border-t border-sky-100">
                  <a
                    href={`https://maps.google.com/?q=بحرية+${branch.city}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold font-cairo text-sky-600 bg-white border border-sky-200 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300 shadow-sm"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    احصل على الاتجاهات
                  </a>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* ── custom navigation row ── */}
      <div className="flex items-center justify-center gap-5 mt-8">
        <button
          onClick={() => api?.scrollPrev()}
          className="w-11 h-11 rounded-full border-2 border-sky-200 bg-white hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center text-sky-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-sky-300/40"
          aria-label="السابق"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              aria-label={`الانتقال إلى الشريحة ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? "1.75rem" : "0.5rem",
                height: "0.5rem",
                background:
                  i === current
                    ? "linear-gradient(90deg,#0ea5e9,#38bdf8)"
                    : "#bae6fd",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => api?.scrollNext()}
          className="w-11 h-11 rounded-full border-2 border-sky-200 bg-white hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center text-sky-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-sky-300/40"
          aria-label="التالي"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
