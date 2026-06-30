import { liquidGlass } from "@/shared/styles/liquidGlass.classes";

type Props = { className?: string };

export function LoadingSkeleton({ className = "h-72" }: Props) {
  return <div className={`animate-pulse rounded-[1.75rem] ${liquidGlass} ${className}`} />;
}
