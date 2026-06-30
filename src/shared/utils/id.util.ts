export const createId = (prefix: string): string =>
  `${prefix}_${Date.now().toString(36)}_${crypto.randomUUID()}`;
