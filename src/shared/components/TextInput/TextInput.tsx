import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { liquidGlassInset } from "@/shared/styles/liquidGlass.classes";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string };
type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string };

const fieldClass = `ui-field ${liquidGlassInset}`;

export function TextInput({ label, ...props }: InputProps) {
  return (
    <label className="ui-field-label">
      {label}
      <input className={fieldClass} {...props} />
    </label>
  );
}

export function TextArea({ label, ...props }: AreaProps) {
  return (
    <label className="ui-field-label">
      {label}
      <textarea className={`${fieldClass} min-h-28 resize-y`} {...props} />
    </label>
  );
}
