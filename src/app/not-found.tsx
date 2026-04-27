import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="glass-panel max-w-xl rounded-[32px] px-8 py-10 text-center">
        <p className="display-font text-6xl text-accent-red">404</p>
        <h1 className="mt-3 text-3xl font-semibold">タイプデータが見つかりません</h1>
        <p className="mt-4 text-sm leading-7 text-foreground/68">
          リンクが古いか、指定された診断結果が存在しません。トップに戻って診断をやり直してください。
        </p>
        <Button asChild className="mt-8">
          <Link href="/">トップへ戻る</Link>
        </Button>
      </div>
    </div>
  );
}
