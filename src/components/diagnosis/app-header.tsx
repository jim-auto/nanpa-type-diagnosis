"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Radar } from "lucide-react";
import { LanguageToggle } from "@/components/diagnosis/language-toggle";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AppHeader() {
  const pathname = usePathname();
  const { locale } = useLocale();

  const navigation = [
    {
      href: "/",
      label: locale === "ja" ? "トップ" : "Top",
    },
    {
      href: "/quiz",
      label: locale === "ja" ? "診断" : "Quiz",
    },
  ];

  return (
    <header className="sticky top-0 z-40 mb-8 pt-4">
      <div className="glass-panel flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-accent-red/15 text-accent-red">
            <Flame className="size-5" />
          </span>

          <div className="hidden sm:block">
            <p className="display-font text-xl text-accent-cream">
              STREET PICKUP TYPE DIAGNOSIS
            </p>
            <p className="text-xs tracking-[0.24em] text-foreground/55">
              {locale === "ja" ? "ナンパタイプ診断" : "Nanpa Type Diagnosis"}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition",
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-foreground/65 hover:bg-white/6 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/quiz">
              <Radar className="size-4" />
              {pathname.startsWith("/quiz") || pathname.startsWith("/result")
                ? locale === "ja"
                  ? "やり直す"
                  : "Retake"
                : locale === "ja"
                  ? "診断開始"
                  : "Start"}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
