import { useState } from "react";
import { SketchButton } from "./Chapter";

const CANDLES = [
  { x: 110, color: "fill-sky" },
  { x: 135, color: "fill-coral" },
  { x: 160, color: "fill-sun" },
  { x: 185, color: "fill-mint" },
  { x: 210, color: "fill-berry" },
];

export function Cake({ name, onAllOut }: { name: string; onAllOut: () => void }) {
  const [out, setOut] = useState<number[]>([]);
  const allOut = out.length === CANDLES.length;

  const blow = (list: number[]) => {
    const next = Array.from(new Set([...out, ...list]));
    if (next.length === out.length) return;
    setOut(next);
    if (next.length === CANDLES.length) onAllOut();
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-sm">
        <div className="wash absolute inset-x-8 top-10 h-40 bg-sun" aria-hidden />
        <svg viewBox="0 0 320 280" className="crayon relative w-full overflow-visible">
          <ellipse cx="160" cy="252" rx="142" ry="16" className="fill-sky stroke-ink" strokeWidth="2.5" />
          <rect x="50" y="170" width="220" height="80" rx="14" className="fill-cream stroke-ink" strokeWidth="2.5" />
          <path
            d="M50 184 q0 -14 14 -14 h192 q14 0 14 14 v10 q-12 22 -24 0 q-14 26 -28 0 q-12 18 -26 0 q-14 28 -28 0 q-12 20 -26 0 q-14 24 -28 0 q-12 22 -26 0 q-17 18 -34 0 z"
            className="fill-coral stroke-ink"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="90" y="105" width="140" height="68" rx="12" className="fill-cream stroke-ink" strokeWidth="2.5" />
          <path
            d="M90 118 q0 -13 13 -13 h114 q13 0 13 13 v8 q-12 20 -24 0 q-12 24 -24 0 q-11 16 -22 0 q-12 24 -24 0 q-11 18 -22 0 q-12 20 -24 0 z"
            className="fill-mint stroke-ink"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {[70, 100, 132, 166, 200, 236].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 228 : 236} r="4.5" className={i % 2 ? "fill-sun stroke-ink" : "fill-berry stroke-ink"} strokeWidth="1.5" />
          ))}
          {[112, 146, 178, 208].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 152 : 160} r="4" className={i % 2 ? "fill-coral stroke-ink" : "fill-sun stroke-ink"} strokeWidth="1.5" />
          ))}
          {CANDLES.map((c, i) => {
            const isOut = out.includes(i);
            return (
              <g key={c.x}>
                <rect x={c.x - 4.5} y="68" width="9" height="38" rx="3" className={`${c.color} stroke-ink`} strokeWidth="2" />
                <line x1={c.x} y1="68" x2={c.x} y2="61" className="stroke-ink" strokeWidth="2" strokeLinecap="round" />
                {isOut ? (
                  <path
                    d={`M${c.x} 58 q-6 -8 0 -14 q6 -8 0 -16`}
                    className="animate-smoke fill-none stroke-muted-foreground"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="吹灭这根蜡烛"
                    className="cursor-pointer outline-none"
                    onClick={() => blow([i])}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") blow([i]);
                    }}
                  >
                    <circle cx={c.x} cy="50" r="17" className="fill-transparent" />
                    <path
                      d={`M${c.x} 36 q10 13 0 25 q-10 -12 0 -25 z`}
                      className="origin-fill-bottom animate-flicker fill-sun stroke-coral"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      style={{ animationDelay: `${i * 0.17}s` }}
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-4 min-h-8 text-center font-hand text-2xl">
        {allOut ? `呼——愿望已经寄出啦，${name}！` : "先闭上眼睛许个愿，再点火苗把它吹灭"}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {allOut ? (
          <SketchButton tone="bg-sun" onClick={() => setOut([])}>
            重新点燃蜡烛
          </SketchButton>
        ) : (
          <SketchButton onClick={() => blow(CANDLES.map((_, i) => i))}>一口气全部吹灭</SketchButton>
        )}
      </div>
    </div>
  );
}
