import type { Article } from "@/entities/article/article.types";

export type BulkRow = {
  id: string;
  line: number;
  article: Article | null;
  noun: string;
  status: string;
  valid: boolean;
};

export type BulkParseResult = {
  rows: BulkRow[];
  validRows: { article: Article; noun: string }[];
};
