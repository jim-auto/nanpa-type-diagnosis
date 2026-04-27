"use client";

import { useEffect, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { ABILITY_LABELS } from "@/data/diagnosis-types";
import { useLocale } from "@/components/providers/locale-provider";
import { type DiagnosisType } from "@/types/diagnosis";
import { getLocalizedText } from "@/lib/utils";

export function TypeStatRadar({ diagnosisType }: { diagnosisType: DiagnosisType }) {
  const { locale } = useLocale();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData = Object.entries(diagnosisType.abilities).map(([key, value]) => ({
    label: getLocalizedText(ABILITY_LABELS[key as keyof typeof ABILITY_LABELS], locale),
    value,
    fullMark: 100,
  }));

  if (!isMounted) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-[28px] border border-dashed border-white/10 bg-white/4 text-sm text-foreground/50">
        {locale === "ja" ? "レーダーチャートを読み込み中..." : "Loading radar chart..."}
      </div>
    );
  }

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData} outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis
            dataKey="label"
            tick={{ fill: "rgba(245,239,227,0.8)", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            dataKey="value"
            stroke={diagnosisType.palette.primary}
            fill={diagnosisType.palette.primary}
            fillOpacity={0.38}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
