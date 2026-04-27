"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { ABILITY_LABELS } from "@/data/diagnosis-types";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getLocalizedText } from "@/lib/utils";
import { type DiagnosisType } from "@/types/diagnosis";
import { ShareActions } from "./share-actions";
import { TypeStatRadar } from "./type-stat-radar";

export function ResultPage({ diagnosisType }: { diagnosisType: DiagnosisType }) {
  const { locale } = useLocale();

  return (
    <div className="space-y-5 pb-6">
      <motion.section
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
        className="overflow-hidden rounded-[36px] border px-6 py-8 sm:px-8 sm:py-10"
        style={{
          borderColor: `${diagnosisType.palette.primary}44`,
          background: `linear-gradient(145deg, ${diagnosisType.palette.glow}, rgba(13, 13, 16, 0.94) 42%, rgba(8, 8, 10, 0.98) 100%)`,
        }}
      >
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <Badge variant="accent">
              {locale === "ja" ? "DIAGNOSIS COMPLETE" : "DIAGNOSIS COMPLETE"}
            </Badge>

            <div className="space-y-3">
              <p
                className="display-font text-5xl leading-none sm:text-7xl"
                style={{ color: diagnosisType.palette.secondary }}
              >
                {diagnosisType.englishName}
              </p>
              <h1 className="text-3xl font-semibold sm:text-5xl">
                {diagnosisType.japaneseName}
              </h1>
              <p className="text-lg leading-8 text-foreground/78">
                {getLocalizedText(diagnosisType.oneLiner, locale)}
              </p>
              <p className="max-w-2xl text-sm leading-7 text-foreground/68 sm:text-base">
                {getLocalizedText(diagnosisType.summary, locale)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {diagnosisType.tags.map((tag) => (
                <Badge key={tag.ja}>{getLocalizedText(tag, locale)}</Badge>
              ))}
            </div>

            <ShareActions diagnosisType={diagnosisType} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="glass-panel rounded-[32px] border p-5 sm:p-6"
            style={{ borderColor: `${diagnosisType.palette.primary}2a` }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex size-11 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${diagnosisType.palette.primary}22`, color: diagnosisType.palette.primary }}
              >
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="display-font text-3xl text-accent-cream">
                  {locale === "ja" ? "ABILITY PROFILE" : "ABILITY PROFILE"}
                </p>
                <p className="text-sm text-foreground/58">
                  {locale === "ja"
                    ? "あなたのタイプが得意な領域"
                    : "Where this archetype naturally excels"}
                </p>
              </div>
            </div>

            <TypeStatRadar diagnosisType={diagnosisType} />

            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(diagnosisType.abilities).map(([key, value]) => (
                <div key={key} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{getLocalizedText(ABILITY_LABELS[key as keyof typeof ABILITY_LABELS], locale)}</span>
                    <span className="display-font text-2xl text-accent-gold">{value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${value}%`,
                        background: `linear-gradient(90deg, ${diagnosisType.palette.primary}, ${diagnosisType.palette.secondary})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="rounded-[32px]">
          <CardHeader>
            <CardTitle>{locale === "ja" ? "強み / Weak Points" : "Strengths / Weak Points"}</CardTitle>
            <CardDescription>
              {locale === "ja"
                ? "武器になる点と、伸びしろになる点を両方チェック。"
                : "See both your natural weapons and the areas to sharpen."}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="space-y-3">
              <p className="display-font text-3xl text-accent-gold">
                {locale === "ja" ? "STRENGTHS" : "STRENGTHS"}
              </p>
              <ul className="space-y-3 text-sm leading-7 text-foreground/78">
                {diagnosisType.strengths.map((item) => (
                  <li key={item.ja} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                    {getLocalizedText(item, locale)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="display-font text-3xl text-accent-red">
                {locale === "ja" ? "WEAKNESSES" : "WEAKNESSES"}
              </p>
              <ul className="space-y-3 text-sm leading-7 text-foreground/78">
                {diagnosisType.weaknesses.map((item) => (
                  <li key={item.ja} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                    {getLocalizedText(item, locale)}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-5">
          <Card className="rounded-[32px]">
            <CardHeader>
              <CardTitle>{locale === "ja" ? "典型行動" : "Typical Move"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-foreground/78 sm:text-base">
                {getLocalizedText(diagnosisType.typicalBehavior, locale)}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[32px]">
            <CardHeader>
              <CardTitle>{locale === "ja" ? "改善アドバイス" : "Improvement Advice"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-foreground/78 sm:text-base">
                {getLocalizedText(diagnosisType.improvementAdvice, locale)}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-[32px]">
            <CardHeader>
              <CardTitle>{locale === "ja" ? "次のアクション" : "Next Action"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-foreground/68">
                {locale === "ja"
                  ? "タイプを知ったら終わりではなく、伸ばすポイントが見えたら勝ちです。もう一度診断しても、すぐトップに戻ってもOK。"
                  : "Knowing your type is only step one. Retake the quiz or jump back to the landing page anytime."}
              </p>
              <Separator />
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/quiz">
                    <RotateCcw className="size-4" />
                    {locale === "ja" ? "もう一度診断する" : "Retake Diagnosis"}
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/">
                    {locale === "ja" ? "トップに戻る" : "Back to Landing"}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
