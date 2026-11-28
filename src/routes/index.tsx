import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SketchButton } from "@/components/birthday/Chapter";
import { NAME } from "@/lib/book";
import { Confetti } from "@/components/birthday/Confetti";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "蔡嘉蕊，生日快乐 · 一本会动的生日绘本" },
      {
        name: "description",
        content: "翻开这本手绘生日绘本：戳气球、吹蜡烛、拆礼物、回味生日这一天、放烟花许愿，这是送给蔡嘉蕊的生日祝福。",
      },
      { property: "og:title", content: "蔡嘉蕊，生日快乐 · 一本会动的生日绘本" },
      {
        property: "og:description",
        content: "戳气球、吹蜡烛、拆礼物、放烟花——一本可以玩的手绘生日祝福绘本。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const name = NAME;
  const [burst, setBurst] = useState(0);
  const party = () => setBurst((n) => n + 1);

  return (
    <main className="min-h-screen">
      <Confetti burst={burst} />

      {/* Cover */}
      <header className="relative mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center overflow-hidden px-4 pt-16 text-center">
        <div className="wash absolute left-0 top-16 h-64 w-64 bg-sky" aria-hidden />
        <div className="wash absolute bottom-20 right-0 h-72 w-72 bg-coral" aria-hidden />
        <div className="wash absolute left-1/3 top-1/2 h-56 w-56 bg-sun" aria-hidden />

        <svg viewBox="0 0 400 70" className="crayon absolute inset-x-0 top-2 mx-auto w-full max-w-2xl" aria-hidden>
          <path d="M0 8 Q200 62 400 8" className="fill-none stroke-ink" strokeWidth="2.5" />
          {[
            [30, 16, "fill-coral"],
            [80, 27, "fill-sun"],
            [130, 34, "fill-mint"],
            [180, 37, "fill-sky"],
            [230, 36, "fill-coral"],
            [280, 31, "fill-sun"],
            [330, 22, "fill-mint"],
          ].map(([x, y, c]) => (
            <polygon
              key={x}
              points={`${Number(x) - 14},${Number(y) - 2} ${Number(x) + 14},${Number(y) + 1} ${x},${Number(y) + 30}`}
              className={`${c} stroke-ink`}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        <svg viewBox="0 0 120 120" className="crayon absolute right-3 top-24 w-20 animate-spin-slow sm:right-10 sm:w-28" aria-hidden>
          {Array.from({ length: 10 }, (_, i) => (
            <line
              key={i}
              x1="60"
              y1="8"
              x2="60"
              y2="22"
              className="stroke-coral"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${i * 36} 60 60)`}
            />
          ))}
          <circle cx="60" cy="60" r="28" className="fill-sun stroke-ink" strokeWidth="2.5" />
        </svg>
        <svg viewBox="0 0 140 60" className="crayon absolute left-2 top-32 w-28 animate-sway sm:left-8 sm:w-36" aria-hidden>
          <path
            d="M25 48 q-20 0 -18 -16 q2 -14 20 -12 q6 -16 26 -12 q14 -10 28 4 q22 -4 26 14 q16 2 12 16 q-2 8 -14 6 z"
            className="fill-cream stroke-ink"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        <p className="relative font-hand text-2xl sm:text-3xl">一本只为你画的小绘本</p>
        <h1 className="relative mt-3 font-display text-6xl leading-tight sm:text-8xl">
          生日快乐
          <span className="mt-2 block -rotate-2 text-5xl text-coral [text-shadow:2px_2px_0_var(--ink)] sm:text-7xl">
            {name}
          </span>
        </h1>
        <p className="relative mt-6 max-w-md text-lg leading-relaxed">
          从前有一天，世界上多了一个很可爱的人。今天，气球、蛋糕、礼物和星星都赶来为你庆祝。
        </p>

        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/balloons"
            className="sketch page-shadow inline-block bg-coral px-6 py-2 font-display text-xl transition-transform hover:-translate-y-0.5 hover:rotate-1"
          >
            翻开绘本 →
          </Link>
          <SketchButton tone="bg-sun" onClick={party}>
            撒一把彩纸
          </SketchButton>
        </div>

      </header>

    </main>
  );
}
