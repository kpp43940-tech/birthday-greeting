import { useState } from "react";
import { SketchButton } from "./Chapter";

const BALLOONS = [
  { wish: "天天开心", color: "fill-coral", delay: "0s" },
  { wish: "好运连连", color: "fill-sun", delay: "0.6s" },
  { wish: "吃不胖", color: "fill-mint", delay: "1.2s" },
  { wish: "睡得香", color: "fill-sky", delay: "0.3s" },
  { wish: "钱包鼓鼓", color: "fill-berry", delay: "0.9s" },
  { wish: "有人疼爱", color: "fill-coral", delay: "1.5s" },
  { wish: "万事顺意", color: "fill-sun", delay: "0.45s" },
];

export function Balloons({ onAllPopped }: { onAllPopped: () => void }) {
  const [popped, setPopped] = useState<number[]>([]);

  const pop = (i: number) => {
    if (popped.includes(i)) return;
    const next = [...popped, i];
    setPopped(next);
    if (next.length === BALLOONS.length) onAllPopped();
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-center gap-x-2 gap-y-4 sm:gap-x-4">
        {BALLOONS.map((b, i) =>
          popped.includes(i) ? (
            <div key={b.wish} className="flex h-36 w-20 items-center justify-center sm:w-24">
              <span className="animate-pop text-center font-hand text-2xl leading-tight text-ink">
                ✦<br />
                {b.wish}
              </span>
            </div>
          ) : (
            <button
              key={b.wish}
              type="button"
              aria-label="戳破气球"
              onClick={() => pop(i)}
              className="h-36 w-20 animate-float cursor-pointer transition-transform hover:scale-110 sm:w-24"
              style={{ animationDelay: b.delay }}
            >
              <svg viewBox="0 0 80 150" className="crayon h-full w-full overflow-visible">
                <path
                  d="M40 92 q-8 18 0 30 q8 14 0 26"
                  className="fill-none stroke-ink"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse cx="40" cy="46" rx="30" ry="38" className={`${b.color} stroke-ink`} strokeWidth="2.5" />
                <polygon points="40,83 33,93 47,93" className={`${b.color} stroke-ink`} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M24 30 q4 -12 14 -15" className="fill-none stroke-cream" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </button>
          ),
        )}
      </div>
      <div className="mt-5 flex flex-col items-center gap-3">
        <p className="font-hand text-xl">
          已经戳破 {popped.length} / {BALLOONS.length} 个气球
        </p>
        {popped.length === BALLOONS.length && (
          <SketchButton tone="bg-mint" onClick={() => setPopped([])}>
            再吹一批气球
          </SketchButton>
        )}
      </div>
    </div>
  );
}
