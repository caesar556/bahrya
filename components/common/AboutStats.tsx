"use client";

import { aboutStats } from "@/constants/constant";
import { Card, CardContent } from "../ui/card";

interface AboutStatsProps {
  statsRef: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

export default function AboutStats({ statsRef }: AboutStatsProps) {
  return (
    <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
      {aboutStats.map((stat, i) => (
        <div key={i} ref={(el) => { statsRef.current[i] = el; }}>
          <Card className="text-center border hover:border-sky-200 hover:shadow-md transition h-full">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-sky-500 font-amiri mb-1">
                {stat.number}
              </div>

              <div className="text-sm text-muted-foreground font-bold font-cairo">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
