export const percent = (value: number) => `${value}%`;

export const toTsv = (rows: string[][]) =>
  rows.map((row) => row.join("\t")).join("\n");
