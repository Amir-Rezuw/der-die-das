import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import { liquidGlass, liquidGlassEdge, liquidGlassShine } from "@/shared/styles/liquidGlass.classes";

type Props = { children: ReactNode; open?: boolean; onClose?: () => void; className?: string };
type Compound = typeof ModalRoot & {
  Header: typeof Header;
  Body: typeof Body;
  Footer: typeof Footer;
};

function ModalRoot({ children, open = true, onClose, className = "" }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4 backdrop-blur-md">
      <section className={`relative max-h-[92vh] w-full max-w-3xl overflow-auto rounded-[1.75rem] ${liquidGlass} ${className}`}>
        <div aria-hidden className={liquidGlassShine} />
        <div aria-hidden className={liquidGlassEdge} />
        <div className="relative z-[1]">
          {onClose ? (
            <div className="flex justify-end p-3">
              <Button tone="ghost" onClick={onClose}>Close</Button>
            </div>
          ) : null}
          {children}
        </div>
      </section>
    </div>
  );
}

function Header({ children }: { children: ReactNode }) {
  return <header className="ui-card-header">{children}</header>;
}

function Body({ children }: { children: ReactNode }) {
  return <div className="ui-card-body">{children}</div>;
}

function Footer({ children }: { children: ReactNode }) {
  return <footer className="ui-card-footer flex flex-wrap justify-end gap-3">{children}</footer>;
}

const Modal = ModalRoot as Compound;
Modal.Header = Header;
Modal.Body = Body;
Modal.Footer = Footer;

export { Modal };
