import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { NAME, PAGES, type PagePath } from "@/lib/book";
import { Confetti } from "./Confetti";

const NAV =
  "sketch page-shadow px-5 py-2 font-display text-lg text-ink transition-transform hover:-translate-y-0.5 hover:rotate-1";

/** Shell for one story page: header, page dots, confetti and prev/next. */
export function BookPage({
  path,
  children,
}: {
  path: PagePath;
  children: (party: () => void) => ReactNode;
}) {
  const [burst, setBurst] = useState(0);
  const i = PAGES.findIndex((p) => p.to === path);
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];

  return (
    <main className="flex min-h-screen flex-col pb-10">
      <Confetti burst={burst} />
      <header className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 pt-5">
        <Link to="/" className="font-hand text-2xl hover:text-coral">
          ❀ {NAME}的生日绘本
        </Link>
        <nav aria-label="绘本页码" className="flex flex-wrap items-center gap-1.5">
          {PAGES.map((p, n) => (
            <Link
              key={p.to}
              to={p.to}
              aria-current={n === i ? "page" : undefined}
              className={`sketch px-2.5 py-0.5 font-hand text-lg transition-transform hover:-translate-y-0.5 ${
                n === i ? "bg-coral" : n < i ? "bg-sun" : "bg-cream"
              }`}
            >
              {p.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="flex-1">{children(() => setBurst((n) => n + 1))}</div>

      <nav aria-label="翻页" className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4">
        <Link to={prev?.to ?? "/"} className={`${NAV} bg-cream`}>
          ← {prev ? "上一页" : "封面"}
        </Link>
        <span className="font-hand text-xl text-muted-foreground">
          {i + 1} / {PAGES.length}
        </span>
        <Link to={next?.to ?? "/"} className={`${NAV} bg-coral`}>
          {next ? "下一页 →" : "回到封面 ↺"}
        </Link>
      </nav>
      <p className="mx-auto mt-4 max-w-3xl px-5 text-center text-xs text-muted-foreground">
        为了让网站主人了解大家的体验，本次浏览的页面和主动选择的内容会以匿名方式记录，不收集姓名或联系方式。
      </p>
    </main>
  );
}
