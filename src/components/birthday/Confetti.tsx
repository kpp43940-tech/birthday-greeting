import { useEffect, useState } from "react";

const COLORS = ["bg-coral", "bg-sun", "bg-mint", "bg-sky", "bg-berry"];

type Piece = { id: number; left: number; delay: number; drift: number; color: string; round: boolean };

/** Paper-scrap confetti. Bump `burst` to throw a new handful. */
export function Confetti({ burst }: { burst: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (burst === 0) return;
    setPieces(
      Array.from({ length: 46 }, (_, i) => ({
        id: burst * 1000 + i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        drift: (Math.random() - 0.5) * 160,
        color: COLORS[i % COLORS.length] ?? "bg-coral",
        round: i % 3 === 0,
      })),
    );
    const t = setTimeout(() => setPieces([]), 3400);
    return () => clearTimeout(t);
  }, [burst]);

  if (pieces.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`absolute top-0 h-3 w-2.5 animate-confetti border border-ink/40 ${p.color} ${p.round ? "rounded-full" : "rounded-[2px]"}`}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
