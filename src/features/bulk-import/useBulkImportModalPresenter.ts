"use client";

import { useMemo, useState } from "react";
import { parseBulkRows } from "./bulkImport.parser";
import { validateBulkRows } from "./bulkImport.validator";

export const useBulkImportModalPresenter = (
  existingNouns: string[],
  onImport: (rows: { article: "der" | "die" | "das"; noun: string }[]) => void,
) => {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const preview = useMemo(
    () => validateBulkRows(parseBulkRows(text), existingNouns),
    [text, existingNouns],
  );
  const confirm = () => {
    onImport(preview.validRows);
    setMessage(`Imported ${preview.validRows.length} cards.`);
    setText("");
  };
  return {
    text,
    message,
    rows: preview.rows,
    validCount: preview.validRows.length,
    canImport: preview.validRows.length > 0,
    setText,
    confirm,
  };
};
