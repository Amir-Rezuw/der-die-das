import type { ReactNode } from "react";
import { gradientTitle } from "@/shared/styles/liquidGlass.classes";

type Props = {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
};

export function PageHeader({ title, description, eyebrow, actions, className = "" }: Props) {
  return (
    <header className={`grid gap-4 ${className}`}>
      {eyebrow ? <p className="text-sm font-bold uppercase tracking-widest text-violet-200/80">{eyebrow}</p> : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid max-w-3xl gap-2">
          <h1 className={`text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${gradientTitle}`}>{title}</h1>
          {description ? <p className="text-base leading-relaxed text-white/70 sm:text-lg">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}
