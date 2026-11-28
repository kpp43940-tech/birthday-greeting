import { useState } from "react";

const GIFTS = [
  { box: "fill-sky", ribbon: "fill-coral", note: "万能许愿券一张：今天你说什么都对。" },
  { box: "fill-sun", ribbon: "fill-berry", note: "一整年的好运气，已为你签收。" },
  { box: "fill-mint", ribbon: "fill-sun", note: "一个大大的拥抱，随时可以兑换。" },
];

export function Gifts({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState<number[]>([]);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {GIFTS.map((g, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={g.note} className="flex flex-col items-center">
            <button
              type="button"
              aria-label={isOpen ? "合上礼物" : "拆开礼物"}
              onClick={() => {
                if (isOpen) setOpen(open.filter((n) => n !== i));
                else {
                  setOpen([...open, i]);
                  onOpen();
                }
              }}
              className={`w-32 cursor-pointer ${isOpen ? "" : "animate-wiggle hover:[animation-play-state:paused]"}`}
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <svg viewBox="0 0 120 130" className="crayon w-full overflow-visible">
                <rect x="15" y="55" width="90" height="65" rx="6" className={`${g.box} stroke-ink`} strokeWidth="2.5" />
                <rect x="52" y="55" width="16" height="65" className={`${g.ribbon} stroke-ink`} strokeWidth="2" />
                <g
                  className="origin-fill-center transition-transform duration-500 ease-out"
                  style={{ transform: isOpen ? "translateY(-30px) rotate(-16deg)" : "none" }}
                >
                  <rect x="8" y="38" width="104" height="22" rx="5" className={`${g.box} stroke-ink`} strokeWidth="2.5" />
                  <rect x="52" y="38" width="16" height="22" className={`${g.ribbon} stroke-ink`} strokeWidth="2" />
                  <ellipse cx="46" cy="29" rx="15" ry="9" className={`${g.ribbon} stroke-ink`} strokeWidth="2" transform="rotate(-18 46 29)" />
                  <ellipse cx="74" cy="29" rx="15" ry="9" className={`${g.ribbon} stroke-ink`} strokeWidth="2" transform="rotate(18 74 29)" />
                  <circle cx="60" cy="33" r="6" className={`${g.ribbon} stroke-ink`} strokeWidth="2" />
                </g>
              </svg>
            </button>
            <div className="mt-2 flex min-h-24 items-start justify-center">
              {isOpen ? (
                <p className="sketch animate-pop bg-cream px-4 py-2 text-center font-hand text-xl leading-snug">
                  {g.note}
                </p>
              ) : (
                <p className="font-hand text-lg text-muted-foreground">点我拆开</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
