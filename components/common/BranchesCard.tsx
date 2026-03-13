"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { branches } from "@/constants/constant";
import { Clock, MapPin, Phone, ChevronRight, ChevronLeft } from "lucide-react";

export default function BranchesCard() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <div className="relative mb-12" data-gsap="branches-carousel">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true, direction: "rtl" }}
      >
        <CarouselContent className="-ml-5 mb-8">
          {branches.map((branch) => (
            <CarouselItem
              key={branch.id}
              className="pl-5 md:basis-1/2 lg:basis-1/3"
            >
              <Card className="group overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 bg-white p-0 ring-1 ring-sky-100 hover:ring-sky-300">
                <div
                  className="relative h-36 flex flex-col justify-end px-6 pb-5"
                  style={{
                    background:
                      "linear-gradient(135deg,#0369a1 0%,#0ea5e9 55%,#38bdf8 100%)",
                  }}
                >
                  <CardHeader className="p-0 relative z-10">
                    <CardTitle className="font-amiri text-white text-[2rem]">
                      {branch.city}
                    </CardTitle>
                    <p className="text-sky-100/75 text-xs font-cairo tracking-widest">
                      {branch.region}
                    </p>
                  </CardHeader>
                </div>

                <CardContent className="px-6 pt-5 pb-4 space-y-3.5">
                  <InfoRow
                    icon={<MapPin className="w-3.5 h-3.5 text-sky-500" />}
                    title={branch.district}
                    subtitle={branch.address}
                  />
                  <InfoRow
                    icon={<Clock className="w-3.5 h-3.5 text-sky-500" />}
                    title={branch.hours}
                  />
                  <InfoRow
                    icon={<Phone className="w-3.5 h-3.5 text-sky-500" />}
                    title={branch.phone}
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* ── navigation ── */}
      <div className="flex items-center justify-center gap-5 mt-8">
        <NavButton onClick={() => api?.scrollPrev()} Icon={ChevronRight} />
        <div className="flex items-center gap-2">
          {Array.from({ length: api?.scrollSnapList().length || 0 }).map(
            (_, i) => (
              <span
                key={i}
                className={`rounded-full transition-all duration-300`}
                style={{
                  width: i === current ? "1.75rem" : "0.5rem",
                  height: "0.5rem",
                  background:
                    i === current
                      ? "linear-gradient(90deg,#0ea5e9,#38bdf8)"
                      : "#bae6fd",
                }}
              />
            ),
          )}
        </div>
        <NavButton onClick={() => api?.scrollNext()} Icon={ChevronLeft} />
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-slate-700 text-sm font-semibold font-cairo">
          {title}
        </p>
        {subtitle && (
          <p className="text-slate-400 text-xs font-cairo mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function NavButton({
  onClick,
  Icon,
}: {
  onClick: () => void;
  Icon: React.FC<any>;
}) {
  return (
    <button
      onClick={onClick}
      className="w-11 h-11 rounded-full border-2 border-sky-200 bg-white hover:bg-sky-500 hover:border-sky-500 flex items-center justify-center text-sky-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-sky-300/40"
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
