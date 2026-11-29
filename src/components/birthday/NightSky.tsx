import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { PRESET_WISHES } from "@/lib/book";
import { SketchButton } from "./Chapter";
import { trackWishSelection } from "@/lib/visitor-tracking";

const STORAGE_KEY = "birthday-wishes";
const COLOR_VARS = ["--coral", "--sun", "--mint", "--sky", "--cream"];

type Particle = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; color: string };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h;
}

export function NightSky({ name, no }: { name: string; no: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const running = useRef(false);
  const [wishes, setWishes] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        const restored = saved.filter((w): w is string => typeof w === "string");
        setWishes(restored);
        trackWishSelection(restored);
      }
    } catch {
      /* ignore broken storage */
    }
  }, []);

  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      running.current = false;
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    particles.current = particles.current.filter((p) => p.life > 0);
    for (const p of particles.current) {
      p.px = p.x;
      p.py = p.y;
      p.vy += 0.045;
      p.vx *= 0.975;
      p.vy *= 0.975;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.013;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(p.px - p.vx * 2.5, p.py - p.vy * 2.5);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (particles.current.length > 0) requestAnimationFrame(loop);
    else running.current = false;
  }, []);

  const burst = useCallback(
    (x: number, y: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }
      const css = getComputedStyle(document.documentElement);
      const pick = () => {
        const v = COLOR_VARS[Math.floor(Math.random() * COLOR_VARS.length)] ?? "--sun";
        return css.getPropertyValue(v).trim() || "white";
      };
      const main = pick();
      for (let i = 0; i < 54; i++) {
        const a = (Math.PI * 2 * i) / 54 + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 3.4;
        particles.current.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 0.75 + Math.random() * 0.35,
          color: i % 4 === 0 ? pick() : main,
        });
      }
      if (!running.current) {
        running.current = true;
        requestAnimationFrame(loop);
      }
    },
    [loop],
  );

  // A little welcome show the first time the sky scrolls into view.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const { width, height } = canvas.getBoundingClientRect();
        [0.25, 0.7, 0.5].forEach((fx, i) =>
          setTimeout(() => burst(width * fx, height * (0.2 + 0.1 * i)), i * 450),
        );
      },
      { threshold: 0.4 },
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, [burst]);

  const onSky = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burst(e.clientX - rect.left, e.clientY - rect.top);
    setActive(null);
  };

  const save = (next: string[]) => {
    setWishes(next);
    trackWishSelection(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    addWish(draft);
    setDraft("");
  };

  const addWish = (raw: string) => {
    const text = raw.trim();
    if (!text || wishes.includes(text)) return;
    const next = [...wishes, text].slice(-24);
    save(next);
    setActive(next.length - 1);
    const canvas = canvasRef.current;
    if (canvas) {
      const { width, height } = canvas.getBoundingClientRect();
      const h = hash(text + (next.length - 1));
      burst((width * (6 + (h % 88))) / 100, (height * (8 + ((h >> 8) % 48))) / 100);
    }
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <div className="sketch-soft page-shadow relative overflow-hidden bg-night text-night-foreground">
        <span className="sketch absolute left-6 top-3 z-20 -rotate-3 bg-sun px-4 py-1 font-hand text-xl text-ink">
          {no}
        </span>
        <div className="relative h-[26rem] sm:h-[30rem]">
          <div className="wash absolute -left-10 top-10 h-48 w-48 bg-berry" aria-hidden />
          <div className="wash absolute -right-10 bottom-0 h-56 w-56 bg-coral opacity-40" aria-hidden />
          <svg viewBox="0 0 80 80" className="crayon absolute right-6 top-8 w-16 sm:w-20" aria-hidden>
            <path d="M52 10 a30 30 0 1 0 18 46 a24 24 0 1 1 -18 -46 z" className="fill-sun stroke-cream" strokeWidth="2" />
          </svg>
          <canvas
            ref={canvasRef}
            onPointerDown={onSky}
            className="absolute inset-0 z-10 h-full w-full cursor-crosshair touch-manipulation"
            aria-label="点击夜空放烟花"
          />
          {wishes.map((w, i) => {
            const h = hash(w + i);
            const left = 6 + (h % 88);
            const top = 8 + ((h >> 8) % 48);
            return (
              <button
                key={`${w}-${i}`}
                type="button"
                aria-label={`愿望：${w}`}
                onClick={() => setActive(active === i ? null : i)}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <span
                  className="block animate-twinkle font-display text-2xl text-sun"
                  style={{ animationDelay: `${(h % 20) / 10}s` }}
                >
                  ★
                </span>
                {active === i && (
                  <span className="sketch absolute left-1/2 top-full z-30 mt-1 w-max max-w-44 -translate-x-1/2 animate-pop bg-cream px-3 py-1 font-hand text-lg text-ink">
                    {w}
                  </span>
                )}
              </button>
            );
          })}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 px-4 text-center">
            <h2 className="font-display text-3xl sm:text-4xl">把愿望挂上夜空</h2>
            <p className="mt-1 font-hand text-xl opacity-90">
              点一点夜空放烟花；写下给{name}的愿望，它会变成一颗星星
            </p>
          </div>
        </div>
        <form onSubmit={submit} className="relative z-20 flex flex-wrap items-center justify-center gap-3 px-5 pb-3 pt-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={30}
            placeholder="写下一个愿望…"
            aria-label="愿望"
            className="sketch min-w-0 flex-1 basis-48 bg-cream px-4 py-2 font-hand text-xl text-ink outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <SketchButton type="submit" tone="bg-sun">
            变成星星
          </SketchButton>
          {wishes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                save([]);
                setActive(null);
              }}
              className="font-hand text-lg underline decoration-wavy underline-offset-4 opacity-80 hover:opacity-100"
            >
              清空星星
            </button>
          )}
        </form>
        <div className="relative z-20 px-5 pb-6">
          <p className="text-center font-hand text-lg opacity-90">或者，直接挑一个现成的愿望：</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {PRESET_WISHES.map((w) => {
              const used = wishes.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  disabled={used}
                  onClick={() => addWish(w)}
                  className="sketch bg-cream px-3 py-1 font-hand text-lg text-ink transition-transform enabled:hover:-translate-y-0.5 enabled:hover:rotate-1 disabled:bg-sun disabled:opacity-80"
                >
                  {used ? "★ " : "☆ "}
                  {w}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
