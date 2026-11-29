import { useEffect, useState, type FormEvent } from "react";
import { DAY, pageNo, type DayPart, type PagePath } from "@/lib/book";
import { BookPage } from "./BookPage";
import { trackDiarySelection } from "@/lib/visitor-tracking";
import { Chapter, SketchButton } from "./Chapter";

function Art({ part }: { part: DayPart }) {
  if (part === "morning")
    return (
      <svg viewBox="0 0 200 130" className="crayon mx-auto w-48 overflow-visible" aria-hidden>
        {[70, 100, 130].map((x, i) => (
          <path
            key={x}
            d={`M${x} 34 q-8 -10 0 -18 q8 -8 0 -16`}
            className="animate-smoke fill-none stroke-muted-foreground [animation-iteration-count:infinite]"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
        <path d="M24 56 h152 q0 62 -76 62 q-76 0 -76 -62 z" className="fill-sky stroke-ink" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="100" cy="56" rx="76" ry="14" className="fill-sun stroke-ink" strokeWidth="2.5" />
        <path d="M44 56 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" className="fill-none stroke-cream" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="128" cy="55" rx="20" ry="8" className="fill-cream stroke-ink" strokeWidth="2" />
        <circle cx="128" cy="54" r="5.5" className="fill-coral stroke-ink" strokeWidth="1.5" />
        <line x1="150" y1="20" x2="112" y2="60" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        <line x1="162" y1="24" x2="122" y2="62" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (part === "afternoon")
    return (
      <svg viewBox="0 0 200 140" className="crayon mx-auto w-48 overflow-visible" aria-hidden>
        <circle cx="160" cy="34" r="20" className="fill-sun stroke-ink" strokeWidth="2.5" />
        <line x1="112" y1="6" x2="100" y2="50" className="stroke-coral" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 44 h80 l-10 88 q-30 8 -60 0 z" className="fill-cream stroke-ink" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M64 74 h72 l-6 56 q-30 8 -60 0 z" className="fill-coral" opacity="0.7" />
        <rect x="54" y="36" width="92" height="12" rx="5" className="fill-mint stroke-ink" strokeWidth="2.5" />
        {[
          [80, 120],
          [96, 112],
          [112, 122],
          [124, 110],
          [88, 104],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" className="fill-ink" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 200 130" className="crayon mx-auto w-48 overflow-visible" aria-hidden>
      <circle cx="100" cy="66" r="58" className="fill-night stroke-ink" strokeWidth="2.5" />
      <path d="M112 30 a34 34 0 1 0 26 54 a28 28 0 1 1 -26 -54 z" className="fill-sun stroke-ink" strokeWidth="2" />
      {[
        [66, 40],
        [80, 86],
        [58, 70],
        [128, 100],
      ].map(([x, y], i) => (
        <text
          key={`${x}-${y}`}
          x={x}
          y={y}
          className="origin-fill-center animate-twinkle fill-cream font-display text-base"
          style={{ animationDelay: `${i * 0.5}s` }}
        >
          ★
        </text>
      ))}
    </svg>
  );
}

/** One page of the birthday diary: pick preset moments or write your own. */
export function DayPage({ part, path }: { part: DayPart; path: PagePath }) {
  return (
    <BookPage path={path}>{(party) => <DayContent part={part} path={path} party={party} />}</BookPage>
  );
}

function DayContent({ part, path, party }: { part: DayPart; path: PagePath; party: () => void }) {
  const day = DAY[part];
  const key = `birthday-diary-${part}`;
  const [picked, setPicked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(saved)) {
        const restored = saved.filter((t): t is string => typeof t === "string");
        setPicked(restored);
        trackDiarySelection(part, restored);
      }
    } catch {
      /* ignore broken storage */
    }
  }, [key, part]);

  const save = (next: string[]) => {
    setPicked(next);
    trackDiarySelection(part, next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const add = (raw: string) => {
    const text = raw.trim();
    if (!text || picked.includes(text)) return;
    const next = [...picked, text].slice(0, 12);
    save(next);
    if (next.length === 3) party();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    add(draft);
    setDraft("");
  };

  return (
    <Chapter no={pageNo(path)} title={day.title} hint={day.hint}>
      <Art part={part} />

      <p className="mt-6 text-center font-hand text-2xl">这段时间做了什么？挑几件，或者自己写</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {day.items.map((item) => {
          const used = picked.includes(item.text);
          return (
            <button
              key={item.text}
              type="button"
              aria-pressed={used}
              onClick={() => (used ? save(picked.filter((t) => t !== item.text)) : add(item.text))}
              className={`sketch px-3 py-1.5 text-left text-base leading-snug transition-transform hover:-translate-y-0.5 hover:rotate-1 ${
                used ? "bg-sun" : "bg-cream"
              }`}
            >
              {used ? "✓ " : "＋ "}
              {item.text}
            </button>
          );
        })}
      </div>

      <form onSubmit={submit} className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={40}
          placeholder="自己写一件…"
          aria-label="自己写一件事"
          className="sketch min-w-0 flex-1 basis-56 bg-cream px-4 py-2 text-lg outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <SketchButton type="submit" tone="bg-mint">
          写进绘本
        </SketchButton>
      </form>

      <div className="mt-8 border-t-2 border-dashed border-ink/30 pt-6">
        <h3 className="text-center font-display text-2xl">这一页的生日记录</h3>
        {picked.length === 0 ? (
          <p className="mt-3 text-center font-hand text-xl text-muted-foreground">
            还是空白的，选一件事贴上来吧
          </p>
        ) : (
          <ol className="mt-4 space-y-3">
            {picked.map((text, i) => {
              const time = day.items.find((it) => it.text === text)?.time;
              return (
                <li
                  key={text}
                  className={`sketch flex items-center gap-3 bg-sun/40 px-4 py-3 ${
                    i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
                  }`}
                >
                  <span className="shrink-0 font-display text-xl text-coral">{time ?? "✦"}</span>
                  <span className="flex-1 text-lg leading-snug">{text}</span>
                  <button
                    type="button"
                    aria-label={`删掉：${text}`}
                    onClick={() => save(picked.filter((t) => t !== text))}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-ink/40 font-display text-lg text-muted-foreground hover:border-coral hover:text-coral"
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </Chapter>
  );
}
