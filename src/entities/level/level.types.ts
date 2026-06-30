import type { Card } from "../card/card.types";

export type Level = {
  id: string;
  title: string;
  description?: string;
  cards: Card[];
  createdAt: string;
  updatedAt: string;
};
