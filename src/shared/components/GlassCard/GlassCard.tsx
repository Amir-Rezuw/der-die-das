import type { ReactNode } from "react";
import { liquidGlass, liquidGlassEdge, liquidGlassShine } from "@/shared/styles/liquidGlass.classes";

type Props = { children: ReactNode; className?: string };
type Compound = typeof GlassCardRoot & {
  Header: typeof Header;
  Body: typeof Body;
  Footer: typeof Footer;
};

function GlassCardRoot({ children, className = "" }: Props) {
  return (
    <section className={`rounded-[1.75rem] ${liquidGlass} ${className}`}>
      <div aria-hidden className={liquidGlassShine} />
      <div aria-hidden className={liquidGlassEdge} />
      <div className="relative z-[1]">{children}</div>
    </section>
  );
}

function Header({ children, className = "" }: Props) {
  return <div className={`ui-card-header ${className}`}>{children}</div>;
}

function Body({ children, className = "" }: Props) {
  return <div className={`ui-card-body ${className}`}>{children}</div>;
}

function Footer({ children, className = "" }: Props) {
  return <div className={`ui-card-footer ${className}`}>{children}</div>;
}

const GlassCard = GlassCardRoot as Compound;
GlassCard.Header = Header;
GlassCard.Body = Body;
GlassCard.Footer = Footer;

export { GlassCard };
