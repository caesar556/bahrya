"use client";

import { forwardRef } from "react";
import { aboutStats } from "@/constants/constant";
import { Card, CardContent } from "../ui/card";

const AboutStats = forwardRef<HTMLDivElement>(function AboutStats(_, ref) {
  return (
    <div
      ref={ref}
      className="about-stats grid grid-cols-2 md:grid-cols-4 gap-6 mt-24"
    >
      {aboutStats.map((stat, i) => (
        <Card
          key={i}
          className="text-center border hover:border-sky-200 hover:shadow-md transition"
        >
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-sky-500 font-amiri mb-1">
              {stat.number}
            </div>

            <div className="text-sm text-muted-foreground font-bold font-cairo">
              {stat.label}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

export default AboutStats;
