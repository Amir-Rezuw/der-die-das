import { liquidGlassInset } from "@/shared/styles/liquidGlass.classes";

type Props = { value: number; label?: string };

export function ProgressBar({ value, label }: Props) {
  const width = `${Math.max(0, Math.min(100, value))}%`;
  return (
    <div className="grid gap-2">
      {label ? <div className="text-sm font-semibold text-white/70">{label}</div> : null}
      <div className={`h-3 overflow-hidden rounded-full ${liquidGlassInset}`}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-mint-300 via-violet-300 to-yellow-300 shadow-[0_0_16px_rgba(94,234,212,0.45)] transition-all duration-500 ease-out"
          style={{ width }}
        />
      </div>
    </div>
  );
}
