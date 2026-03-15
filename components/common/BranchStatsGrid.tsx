"use client";

import { branchStats } from "@/constants/constant";
import { MapPin, Star, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const icons = [MapPin, Star, Users, Clock];

export default function BranchStatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
      {branchStats.map((stat, i) => {
        const Icon = icons[i];

        return (
          <div className="stats-card" key={i}>
            <Card
              key={i}
              className=" group relative overflow-hidden rounded-2xl border-sky-100 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg hover:border-sky-200 transition-all duration-300"
            >
              <CardContent className="p-6 text-center relative">
                {/* glow blob */}
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-sky-400/10 blur-2xl group-hover:bg-sky-400/20 transition-all duration-500" />

                {/* icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 mb-4 group-hover:bg-sky-100 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-sky-500" />
                </div>

                {/* number */}
                <div
                  className="font-amiri font-bold bg-gradient-to-br from-sky-600 to-sky-400 bg-clip-text text-transparent leading-none mb-1"
                  style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)" }}
                >
                  {stat.number}
                </div>

                {/* label */}
                <p className="text-slate-700 font-cairo font-semibold text-sm mb-0.5">
                  {stat.label}
                </p>

                {/* sub */}
                <p className="text-slate-400 font-cairo text-xs font-light">
                  {stat.sub}
                </p>

                {/* bottom accent line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-gradient-to-r from-sky-400 to-sky-300 rounded-full group-hover:w-1/2 transition-all duration-500" />
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
