"use client";

import { useMemo, useState } from "react";
import { Copy, Share2 } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { type DiagnosisType } from "@/types/diagnosis";

export function ShareActions({ diagnosisType }: { diagnosisType: DiagnosisType }) {
  const { locale } = useLocale();
  const [feedback, setFeedback] = useState<"idle" | "copied" | "error">("idle");

  const shareText = useMemo(
    () =>
      locale === "ja"
        ? `診断結果は「${diagnosisType.englishName} / ${diagnosisType.japaneseName}」だった。 #ナンパタイプ診断`
        : `My result was "${diagnosisType.englishName} / ${diagnosisType.japaneseName}". #StreetPickupTypeDiagnosis`,
    [diagnosisType.englishName, diagnosisType.japaneseName, locale],
  );

  const handleShareOnX = () => {
    const shareUrl = window.location.href;
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText,
    )}&url=${encodeURIComponent(shareUrl)}`;

    window.open(intentUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFeedback("copied");
    } catch (error) {
      console.error(error);
      setFeedback("error");
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={handleShareOnX}>
          <Share2 className="size-4" />
          {locale === "ja" ? "結果をXでシェア" : "Share on X"}
        </Button>
        <Button variant="outline" onClick={handleCopyLink}>
          <Copy className="size-4" />
          {locale === "ja" ? "リンクをコピー" : "Copy Link"}
        </Button>
      </div>
      <p className="text-xs text-foreground/58">
        {feedback === "copied"
          ? locale === "ja"
            ? "リンクをコピーしました。"
            : "Link copied."
          : feedback === "error"
            ? locale === "ja"
              ? "コピーに失敗しました。ブラウザ設定を確認してください。"
              : "Could not copy the link. Check browser permissions."
            : locale === "ja"
              ? "結果ページのURLをそのまま共有できます。"
              : "You can share the result page URL directly."}
      </p>
    </div>
  );
}
