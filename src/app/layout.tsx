import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ひとり飲みポスト - 駅で探す、1人飲みの良い店",
  description:
    "「ここで1人飲みしてよかった」が集まる掲示板。駅名で検索して、1人飲みにぴったりのお店を見つけよう。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">
        <header className="border-b border-[var(--color-warm-200)]">
          <div className="max-w-2xl mx-auto px-4 py-4">
            <a href="/" className="text-xl font-bold tracking-tight">
              ひとり飲みポスト
            </a>
            <p className="text-sm text-[var(--color-warm-600)] mt-0.5">
              「ここで1人飲みしてよかった」が集まる場所
            </p>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-8">{children}</main>
        <footer className="border-t border-[var(--color-warm-200)] mt-16">
          <div className="max-w-2xl mx-auto px-4 py-6 text-sm text-[var(--color-warm-500)]">
            &copy; 2026 ひとり飲みポスト
          </div>
        </footer>
      </body>
    </html>
  );
}
