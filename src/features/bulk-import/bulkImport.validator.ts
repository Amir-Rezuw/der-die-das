import type { BulkParseResult, BulkRow } from "./bulkImport.types";

export const validateBulkRows = (
  rows: BulkRow[],
  existingNouns: string[],
): BulkParseResult => {
  const seen = new Set<string>();
  const existing = new Set(existingNouns.map(normalizeNoun));
  const validated = rows.map((row) => validateRow(row, seen, existing));
  return {
    rows: validated,
    validRows: validated
      .filter((row) => row.valid && row.article)
      .map((row) => ({ article: row.article!, noun: row.noun })),
  };
};

const validateRow = (
  row: BulkRow,
  seen: Set<string>,
  existing: Set<string>,
): BulkRow => {
  const key = normalizeNoun(row.noun);
  const status = getStatus(row, key, seen, existing);
  if (key) seen.add(key);
  return { ...row, status, valid: status === "Ready" };
};

const getStatus = (
  row: BulkRow,
  key: string,
  seen: Set<string>,
  existing: Set<string>,
) => {
  if (!row.article) return "Invalid article";
  if (!key) return "Empty noun";
  if (existing.has(key)) return "Duplicate in level";
  if (seen.has(key)) return "Duplicate in paste";
  return "Ready";
};

const normalizeNoun = (noun: string) => noun.trim().toLocaleLowerCase("de-DE");
