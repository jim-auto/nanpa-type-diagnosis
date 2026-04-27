import type { Metadata } from "next";
import { Bebas_Neue, Noto_Sans_JP } from "next/font/google";
import { AppHeader } from "@/components/diagnosis/app-header";
import { LocaleProvider } from "@/components/providers/locale-provider";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "ナンパタイプ診断 | Street Pickup Type Diagnosis",
  description:
    "街での一声、距離の詰め方、アポの取り方から、あなたのナンパスタイルを8タイプで診断するダーク＆ストリートなWebアプリ。",
  keywords: [
    "ナンパタイプ診断",
    "Street Pickup Type Diagnosis",
    "診断アプリ",
    "コミュニケーション診断",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body
        className={`${notoSansJp.variable} ${bebasNeue.variable} bg-background text-foreground antialiased`}
      >
        <LocaleProvider>
          <div className="relative min-h-screen overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#ff3737]/20 blur-[120px]" />
              <div className="absolute right-[-4rem] top-20 h-96 w-96 rounded-full bg-[#d7a32b]/15 blur-[140px]" />
              <div className="absolute bottom-[-8rem] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-[#9f1239]/15 blur-[160px]" />
              <div className="grid-overlay absolute inset-0 opacity-30" />
            </div>

            <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-12 sm:px-6 lg:px-8">
              <AppHeader />
              <main className="flex-1">{children}</main>
            </div>
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
