import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function PageShell({ children, className = "" }: Props) {
  return (
    <main className={`ui-page mx-auto w-full max-w-6xl ${className}`}>
      {children}
    </main>
  );
}
