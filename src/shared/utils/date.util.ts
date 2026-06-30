export const nowIso = (date = new Date()): string => date.toISOString();

export const addMinutes = (date: Date, minutes: number): string =>
  new Date(date.getTime() + minutes * 60_000).toISOString();

export const addDays = (date: Date, days: number): string =>
  new Date(date.getTime() + days * 86_400_000).toISOString();
