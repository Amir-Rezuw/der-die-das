import type { Level } from "../level/level.types";

export type Course = {
  id: string;
  title: string;
  description?: string;
  levels: Level[];
  createdAt: string;
  updatedAt: string;
};
