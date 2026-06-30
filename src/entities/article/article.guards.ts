import { ARTICLES } from "./article.constants";
import type { Article } from "./article.types";

export const normalizeArticle = (value: string): Article | null => {
  const normalized = value.trim().toLowerCase();
  return ARTICLES.includes(normalized as Article) ? (normalized as Article) : null;
};

export const isArticle = (value: unknown): value is Article =>
  typeof value === "string" && ARTICLES.includes(value as Article);
