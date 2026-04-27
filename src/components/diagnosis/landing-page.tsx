"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Target, Zap } from "lucide-react";
import { DIAGNOSIS_TYPES } from "@/data/diagnosis-types";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLocalizedText } from "@/lib/utils";

const featureIcons = [Zap, Target, Sparkles];

export function LandingPage() {
  const { locale } = useLocale();

  const featureCards = [
    {
      title:
        locale === "ja" ? "行動ベース12問" : "12 behavior-based questions",
      description:
        locale === "ja"
          ? "盛るための心理テストではなく、街での立ち回りをそのまま聞く4択構成。"
          : "Not a vague personality quiz—12 street-level behavior questions with 4 concrete choices each.",
    },
    {
      title:
        locale === "ja" ? "8タイプに即マッピング" : "Instantly mapped to 8 types",
      description:
        locale === "ja"
          ? "ローラー、刺し、トーク、策士、関係構築まで、現場の勝ち筋に沿って診断。"
          : "Mapped to eight field-tested archetypes—from volume rollers to closers and trust builders.",
    },
    {
      title:
        locale === "ja" ? "結果はガチめに濃い" : "Results with real depth",
      description:
        locale === "ja"
          ? "強み・弱み・典型行動・改善ポイントまで、次の現場に持ち帰れる内容で返します。"
          : "Your result includes strengths, weak points, signature behavior, and practical refinement advice.",
    },
  ];

  return (
    <div className="space-y-10 pb-10 sm:space-y-14">
      <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-white/8 via-white/3 to-transparent px-6 py-10 sm:px-10 sm:py-14">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(255,71,71,0.18),transparent_65%)] lg:block" />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <Badge variant="accent">
                {locale === "ja" ? "STREET STYLE DIAGNOSIS" : "STREET STYLE DIAGNOSIS"}
              </Badge>

              <div className="space-y-3">
              <p className="display-font whitespace-pre-line text-5xl leading-none text-accent-cream sm:text-7xl">
                {locale === "ja"
                    ? "YOUR NANPA\nTYPE"
                    : "YOUR STREET\nARCHETYPE"}
                </p>
                <h1 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
                  {locale === "ja"
                    ? "その一声、感覚で打ってない？ あなたのナンパタイプを診断しよう。"
                    : "Still running your game on instinct alone? Diagnose your pickup archetype."}
                </h1>
              </div>

              <p className="max-w-2xl text-base leading-7 text-foreground/72 sm:text-lg">
                {locale === "ja"
                  ? "街での入り方、空気の読み方、押し方、つなぎ方。リアルな行動パターンを12問で切り出して、8タイプのどこに寄っているかを可視化します。"
                  : "How you enter, read the room, push, and connect—12 real-world behavior questions reveal which of the 8 street archetypes you resemble most."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <Link href="/quiz">
                  {locale === "ja" ? "診断を始める" : "Start Diagnosis"}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#types">
                  {locale === "ja" ? "8タイプを見る" : "Explore the 8 types"}
                </Link>
              </Button>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  label: locale === "ja" ? "質問数" : "Questions",
                  value: "12",
                },
                {
                  label: locale === "ja" ? "タイプ数" : "Archetypes",
                  value: "8",
                },
                {
                  label: locale === "ja" ? "所要時間" : "Time",
                  value: locale === "ja" ? "約2分" : "~2 min",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-[24px] px-5 py-4"
                >
                  <p className="display-font text-3xl text-accent-gold">{stat.value}</p>
                  <p className="text-sm text-foreground/65">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {DIAGNOSIS_TYPES.slice(0, 4).map((type) => (
              <div
                key={type.id}
                className="glass-panel rounded-[28px] border px-5 py-5"
                style={{ borderColor: `${type.palette.primary}33` }}
              >
                <p className="display-font text-3xl" style={{ color: type.palette.secondary }}>
                  {type.englishName}
                </p>
                <p className="mb-3 text-sm text-foreground/75">{type.japaneseName}</p>
                <p className="text-sm leading-6 text-foreground/65">
                  {getLocalizedText(type.oneLiner, locale)}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {featureCards.map((feature, index) => {
          const Icon = featureIcons[index];

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="h-full rounded-[28px]">
                <CardHeader>
                  <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent-red/12 text-accent-red">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          );
        })}
      </section>

      <section id="types" className="space-y-5">
        <div className="space-y-2">
          <Badge variant="red">
            {locale === "ja" ? "8 STREET ARCHETYPES" : "8 STREET ARCHETYPES"}
          </Badge>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            {locale === "ja"
              ? "あなたの勝ち筋は、どのタイプに寄っている？"
              : "Which archetype is your natural win condition closest to?"}
          </h2>
          <p className="max-w-3xl text-sm leading-6 text-foreground/68 sm:text-base">
            {locale === "ja"
              ? "見た目、トーク、メンタル、導線設計、関係構築。強いポイントの出方は人によって違います。"
              : "Looks, talk, mentality, route design, and trust-building all create different forms of advantage."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {DIAGNOSIS_TYPES.map((type, index) => (
            <motion.article
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="glass-panel rounded-[28px] p-5"
              style={{ borderColor: `${type.palette.primary}30` }}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p
                    className="display-font text-3xl leading-none"
                    style={{ color: type.palette.secondary }}
                  >
                    {type.englishName}
                  </p>
                  <p className="mt-1 text-sm text-foreground/65">{type.japaneseName}</p>
                </div>
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: type.palette.primary }}
                />
              </div>

              <p className="mb-5 text-sm leading-6 text-foreground/72">
                {getLocalizedText(type.oneLiner, locale)}
              </p>

              <div className="flex flex-wrap gap-2">
                {type.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag.ja}>{getLocalizedText(tag, locale)}</Badge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[32px] border border-accent-gold/20 px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <p className="display-font text-4xl text-accent-gold">READY TO RUN THE DIAGNOSIS?</p>
            <p className="text-base leading-7 text-foreground/72">
              {locale === "ja"
                ? "タイプを知ると、盛り方ではなく『何を伸ばすか』が見えます。まずは今の自分の型を確認。"
                : "Know your current type first, then decide what to sharpen instead of guessing blindly."}
            </p>
          </div>

          <Button asChild size="lg" variant="gold">
            <Link href="/quiz">
              {locale === "ja" ? "2分で診断する" : "Diagnose in 2 Minutes"}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
