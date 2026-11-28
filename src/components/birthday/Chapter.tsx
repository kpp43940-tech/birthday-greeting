import type { ReactNode } from "react";

export function Chapter({
  no,
  title,
  hint,
  children,
}: {
  no: string;
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <div className="paper sketch-soft page-shadow relative px-5 py-8 sm:px-10 sm:py-10">
        <span className="sketch absolute -top-4 left-6 -rotate-3 bg-sun px-4 py-1 font-hand text-xl">
          {no}
        </span>
        <h2 className="mt-2 text-center font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="mt-2 text-center font-hand text-xl text-muted-foreground">{hint}</p>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function SketchButton({
  children,
  onClick,
  type = "button",
  tone = "bg-coral",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  tone?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`sketch page-shadow ${tone} px-5 py-2 font-display text-lg text-ink transition-transform hover:-translate-y-0.5 hover:rotate-1 active:translate-y-0.5`}
    >
      {children}
    </button>
  );
}
