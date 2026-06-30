import type { Card } from "./card.types";

export const isCardLearned = (card: Card): boolean =>
  card.learned === true || card.stats.timesSeen > 0;
