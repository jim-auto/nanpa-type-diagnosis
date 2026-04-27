# ナンパタイプ診断 / Street Pickup Type Diagnosis

ダークでストリート寄りの世界観で、行動ベースの12問から「街での立ち回りタイプ」を8つのアーキタイプに分類する Next.js 15 製の診断アプリです。

## 技術スタック

 - Next.js 15 (App Router)
 - TypeScript
 - Tailwind CSS 4
 - shadcn/ui style components + Radix UI
 - Framer Motion
 - Recharts

## 開発コマンド

```bash
npm run dev
npm run lint
npm run build
```

GitHub Pages 用のビルド確認をローカルで行う場合は、PowerShell で以下を実行します。

```powershell
$env:GITHUB_ACTIONS="true"
$env:GITHUB_REPOSITORY="jim-auto/nanpa-type-diagnosis"
npm run build
```

## 主要ファイル構成

```text
src/
  app/
    page.tsx                 # ランディングページ
    quiz/page.tsx            # 12問の診断クイズ
    result/[typeId]/page.tsx # 診断結果ページ
    not-found.tsx            # カスタム404
  components/
    diagnosis/               # LP / クイズ / 結果のUI
    providers/               # 言語切替コンテキスト
    ui/                      # shadcn/ui風の共通コンポーネント
  data/
    diagnosis-types.ts       # 8タイプの定義データ
    diagnosis-questions.ts   # 12問の診断質問データ
  lib/
    diagnosis.ts             # スコア計算とタイブレーク
    utils.ts                 # 共通ユーティリティ
  types/
    diagnosis.ts             # ドメイン型定義
```

## 機能

 - 日本語/英語切替
 - 12問・4択の行動ベース診断
 - 8タイプのスコアリングとタイブレーク
 - レーダーチャート付き結果表示
 - Xシェア / リンクコピー / 再診断

## デプロイ

### GitHub Pages

このリポジトリには `.github/workflows/deploy.yml` を含めてあり、`main` ブランチへ push すると GitHub Pages に自動デプロイできます。

想定公開 URL:

```text
https://jim-auto.github.io/nanpa-type-diagnosis/
```

リポジトリ設定では **Settings → Pages → Build and deployment** を **GitHub Actions** にしてください。

### Vercel

`npm run build` が通る構成なので、Vercel にもそのままデプロイできます。
