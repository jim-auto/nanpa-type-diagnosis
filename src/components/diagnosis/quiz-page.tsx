"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import { DIAGNOSIS_QUESTIONS } from "@/data/diagnosis-questions";
import { evaluateDiagnosis } from "@/lib/diagnosis";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { getLocalizedText } from "@/lib/utils";

export function QuizPage() {
  const router = useRouter();
  const { locale } = useLocale();
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalQuestions = DIAGNOSIS_QUESTIONS.length;
  const currentQuestion = DIAGNOSIS_QUESTIONS[currentIndex];
  const progressValue = ((currentIndex + 1) / totalQuestions) * 100;

  const helperCardCopy = useMemo(
    () => ({
      title: locale === "ja" ? "判定ロジック" : "How it decides",
      description:
        locale === "ja"
          ? "各回答で8タイプにスコア加算。最高得点が複数ある場合は『メンタル → 空気読み → 声掛け力』の順で判定。"
          : "Each answer adds points across all 8 types. Ties are broken by Mental → Vibe Read → Opener.",
    }),
    [locale],
  );

  const handleSelect = (optionIndex: number) => {
    if (isSubmitting) {
      return;
    }

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = optionIndex;
    setAnswers(nextAnswers);

    if (currentIndex === totalQuestions - 1) {
      const result = evaluateDiagnosis(nextAnswers);
      setIsSubmitting(true);
      window.sessionStorage.setItem(
        "nanpa-type-last-result",
        JSON.stringify({
          typeId: result.winner.id,
          score: result.winnerScore,
        }),
      );
      router.push(`/result/${result.winner.id}`);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      return;
    }

    setCurrentIndex((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentIndex(0);
    setIsSubmitting(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px] lg:items-start">
      <div className="space-y-5">
        <Card className="rounded-[32px] p-1">
          <CardContent className="space-y-6 p-5 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <Badge variant="accent">
                  {locale === "ja" ? "LIVE DIAGNOSIS MODE" : "LIVE DIAGNOSIS MODE"}
                </Badge>
                <div>
                  <p className="display-font text-4xl text-accent-cream sm:text-5xl">
                    QUESTION {String(currentIndex + 1).padStart(2, "0")}
                  </p>
                  <p className="text-sm text-foreground/65">
                    {locale === "ja"
                      ? `全${totalQuestions}問中 ${currentIndex + 1}問目`
                      : `${currentIndex + 1} of ${totalQuestions}`}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBack} disabled={currentIndex === 0}>
                  <ArrowLeft className="size-4" />
                  {locale === "ja" ? "戻る" : "Back"}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleRestart}>
                  <RotateCcw className="size-4" />
                  {locale === "ja" ? "最初から" : "Restart"}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-foreground/55">
                <span>{locale === "ja" ? "進捗" : "Progress"}</span>
                <span>{Math.round(progressValue)}%</span>
              </div>
              <Progress value={progressValue} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <p className="display-font text-2xl text-accent-gold">
                    {locale === "ja" ? "BEHAVIOR CHECK" : "BEHAVIOR CHECK"}
                  </p>
                  <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
                    {getLocalizedText(currentQuestion.prompt, locale)}
                  </h1>
                  <p className="text-sm leading-6 text-foreground/68">
                    {locale === "ja"
                      ? "直感で選んでください。理想ではなく、現場で一番やりがちな動きが正解です。"
                      : "Answer on instinct. Choose what you actually do in the field, not what sounds ideal."}
                  </p>
                </div>

                <div className="grid gap-3">
                  {currentQuestion.options.map((option, optionIndex) => (
                    <motion.button
                      key={option.id}
                      type="button"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelect(optionIndex)}
                      className="group glass-panel rounded-[26px] border px-5 py-5 text-left transition hover:border-accent-gold/35"
                    >
                      <div className="flex items-start gap-4">
                        <span className="display-font mt-0.5 text-3xl text-accent-red">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <div className="space-y-2">
                          <p className="text-base font-medium leading-7 text-foreground/92">
                            {getLocalizedText(option.text, locale)}
                          </p>
                          <p className="text-xs uppercase tracking-[0.22em] text-foreground/45 transition group-hover:text-accent-gold">
                            {locale === "ja" ? "クリックで選択" : "Click to select"}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4 lg:sticky lg:top-28">
        <Card className="rounded-[28px]">
          <CardHeader>
            <div className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-accent-gold/12 text-accent-gold">
              <Sparkles className="size-5" />
            </div>
            <CardTitle>{helperCardCopy.title}</CardTitle>
            <CardDescription>{helperCardCopy.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Separator />
            <div className="space-y-3 text-sm leading-6 text-foreground/70">
              <p>
                {locale === "ja"
                  ? "トップタイプは最終結果ページで能力パラメータと改善アドバイスまで表示されます。"
                  : "The top type unlocks a full result view with ability parameters and improvement advice."}
              </p>
              <p>
                {locale === "ja"
                  ? "回答は保存せず、その場で診断だけを返す軽量構成です。"
                  : "Answers are not stored remotely; the diagnosis runs client-side for a lightweight flow."}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle>{locale === "ja" ? "ショートカット" : "Shortcuts"}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button asChild variant="outline">
              <Link href="/">{locale === "ja" ? "トップへ戻る" : "Back to top"}</Link>
            </Button>
            <Button variant="ghost" onClick={handleRestart}>
              {locale === "ja" ? "この診断をリセット" : "Reset this run"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
