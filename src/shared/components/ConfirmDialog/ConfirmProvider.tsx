"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Button } from "../Button/Button";
import { Modal } from "../Modal/Modal";

type ConfirmTone = "danger" | "primary";

export type ConfirmOptions = {
  title: string;
  message?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmTone;
};

type ConfirmState = ConfirmOptions & { resolve: (value: boolean) => void };

const ConfirmContext = createContext<((options: ConfirmOptions) => Promise<boolean>) | null>(null);

const toneAccent: Record<ConfirmTone, string> = {
  danger: "from-rose-500/30 to-rose-600/10 text-rose-100 ring-rose-300/25",
  primary: "from-violet-500/30 to-violet-600/10 text-violet-100 ring-violet-300/25",
};

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConfirmState | null>(null);

  const confirm = useCallback(
    (options: ConfirmOptions) =>
      new Promise<boolean>((resolve) => setState({ ...options, resolve })),
    [],
  );

  const settle = useCallback(
    (value: boolean) =>
      setState((current) => {
        current?.resolve(value);
        return null;
      }),
    [],
  );

  const tone = state?.tone ?? "danger";

  const value = useMemo(() => confirm, [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <Modal open={Boolean(state)} onClose={() => settle(false)} className="max-w-md">
        <Modal.Body>
          <div className="grid gap-5 text-center">
            <span
              className={`mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-inset ${toneAccent[tone]}`}
            >
              <WarningGlyph />
            </span>
            <div className="grid gap-2">
              <h2 className="text-2xl font-black tracking-tight">{state?.title}</h2>
              {state?.message ? (
                <p className="text-pretty text-white/65">{state.message}</p>
              ) : null}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button tone="ghost" onClick={() => settle(false)}>
            {state?.cancelLabel ?? "Cancel"}
          </Button>
          <Button tone={tone === "danger" ? "danger" : "primary"} onClick={() => settle(true)}>
            {state?.confirmLabel ?? "Confirm"}
          </Button>
        </Modal.Footer>
      </Modal>
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const confirm = useContext(ConfirmContext);
  if (!confirm) throw new Error("useConfirm must be used within a ConfirmProvider");
  return confirm;
}

function WarningGlyph() {
  return (
    <svg aria-hidden className="size-7" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
