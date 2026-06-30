import type { FormEventHandler, ReactNode } from "react";
import { Button } from "../Button/Button";
import { TextArea, TextInput } from "../TextInput/TextInput";

type Props = {
  submitLabel: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  titlePlaceholder?: string;
  descriptionPlaceholder?: string;
  titleDefault?: string;
  descriptionDefault?: string;
  descriptionField?: "input" | "textarea";
  footer?: ReactNode;
};

export function CreateItemForm({
  submitLabel,
  onSubmit,
  titlePlaceholder,
  descriptionPlaceholder,
  titleDefault,
  descriptionDefault,
  descriptionField = "input",
  footer,
}: Props) {
  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput label="Title" name="title" placeholder={titlePlaceholder} defaultValue={titleDefault} required />
        {descriptionField === "textarea" ? (
          <TextArea label="Description" name="description" placeholder={descriptionPlaceholder} defaultValue={descriptionDefault} />
        ) : (
          <TextInput label="Description" name="description" placeholder={descriptionPlaceholder} defaultValue={descriptionDefault} />
        )}
      </div>
      <div className="ui-form-footer">
        {footer}
        <Button className="min-w-[8.5rem] px-5" type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
