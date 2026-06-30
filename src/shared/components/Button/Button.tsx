import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  href?: string;
  tone?: "primary" | "soft" | "danger" | "ghost" | "der" | "die" | "das";
};

const base =
  "relative inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl border px-4 py-2 text-sm font-bold transition-all duration-200 before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0.1)_32%,transparent_58%)] before:opacity-75 after:pointer-events-none after:absolute after:inset-x-3 after:top-1 after:h-px after:bg-white/60 after:blur-[0.5px] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const articleBase =
  "isolate rounded-[1.35rem] border-white/20 text-white backdrop-blur-2xl before:opacity-90 after:inset-x-5 after:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

const tones = {
  primary:
    "border-violet-300/30 bg-gradient-to-br from-violet-500 to-violet-600 text-white shadow-[0_8px_24px_rgba(124,58,237,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] hover:from-violet-400 hover:to-violet-500",
  soft:
    "border-white/12 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:bg-white/[0.09] hover:shadow-[0_6px_20px_rgba(17,24,39,0.35),inset_0_1px_0_rgba(255,255,255,0.18)]",
  danger:
    "border-rose-300/25 bg-gradient-to-br from-rose-500/95 to-rose-600/95 text-white shadow-[0_8px_24px_rgba(251,113,133,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] hover:from-rose-400 hover:to-rose-500",
  ghost:
    "border-transparent bg-transparent text-white/80 hover:border-white/8 hover:bg-white/[0.05] hover:text-white",
  der:
    `${articleBase} bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(145deg,rgba(96,165,250,0.95),rgba(37,99,235,0.82)_52%,rgba(30,64,175,0.78))] shadow-[0_18px_42px_rgba(37,99,235,0.36),inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-18px_32px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:border-sky-100/70 hover:shadow-[0_24px_52px_rgba(37,99,235,0.48),0_0_0_1px_rgba(186,230,253,0.18),inset_0_1px_0_rgba(255,255,255,0.62),inset_0_-18px_32px_rgba(15,23,42,0.18)] focus-visible:outline-sky-200`,
  die:
    `${articleBase} bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(145deg,rgba(251,113,133,0.96),rgba(219,39,119,0.84)_54%,rgba(159,18,57,0.78))] shadow-[0_18px_42px_rgba(251,113,133,0.34),inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-18px_32px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:border-rose-100/70 hover:shadow-[0_24px_52px_rgba(251,113,133,0.46),0_0_0_1px_rgba(254,205,211,0.18),inset_0_1px_0_rgba(255,255,255,0.62),inset_0_-18px_32px_rgba(15,23,42,0.18)] focus-visible:outline-rose-200`,
  das:
    `${articleBase} bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(145deg,rgba(94,234,212,0.94),rgba(20,184,166,0.84)_54%,rgba(13,148,136,0.78))] shadow-[0_18px_42px_rgba(94,234,212,0.28),inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-18px_32px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:border-mint-100/70 hover:shadow-[0_24px_52px_rgba(94,234,212,0.4),0_0_0_1px_rgba(153,246,228,0.18),inset_0_1px_0_rgba(255,255,255,0.62),inset_0_-18px_32px_rgba(15,23,42,0.18)] focus-visible:outline-mint-200`,
};

export function Button({ children, href, tone = "primary", className = "", ...props }: Props) {
  const classes = `${base} ${tones[tone]} ${className}`;
  if (href) return <Link className={classes} href={href}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}
