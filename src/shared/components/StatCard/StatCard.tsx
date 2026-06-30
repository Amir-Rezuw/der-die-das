import { liquidGlassInset } from "@/shared/styles/liquidGlass.classes";

type Props = { label: string; value: string | number; accent?: string };

export function StatCard({ label, value, accent = "text-mint-200" }: Props) {
  return (
    <div className={`rounded-2xl p-4 ${liquidGlassInset}`}>
      <div className={`text-2xl font-black tracking-tight ${accent}`}>{value}</div>
      <div className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/55">{label}</div>
    </div>
  );
}
