import { normalizeArticle } from "@/entities/article/article.guards";
import type { BulkRow } from "./bulkImport.types";

export const parseBulkRows = (input: string): BulkRow[] =>
  input
    .split(/\r?\n/)
    .map((raw, index) => ({ raw: raw.trim(), line: index + 1 }))
    .filter((line) => line.raw.length > 0)
    .map(({ raw, line }) => parseLine(raw, line));

const parseLine = (raw: string, line: number): BulkRow => {
  const parts = raw.split(raw.includes("\t") ? "\t" : ",").map((part) => part.trim());
  const first = normalizeArticle(parts[0] ?? "");
  const second = normalizeArticle(parts[1] ?? "");
  const noun = first ? parts[1] ?? "" : parts[0] ?? "";
  const article = first ?? second;
  return {
    id: `row-${line}`,
    line,
    article,
    noun: noun.trim(),
    status: "",
    valid: false,
  };
};
