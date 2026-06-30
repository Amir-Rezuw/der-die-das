import { ARTICLES } from "@/entities/article/article.constants";
import type { Article } from "@/entities/article/article.types";
import { shuffle } from "@/shared/utils/shuffle.util";

export const getAnswerOptions = (): Article[] => shuffle(ARTICLES);
