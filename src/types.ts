export type ConsoleEntry = {
  id: string;
  kind: "log" | "warn" | "error";
  args: unknown[];
  ts: number;
};

export type RunResultMessage =
  | { type: "console"; kind: "log" | "warn" | "error"; args: unknown[] }
  | { type: "runtime-error"; message: string; stack?: string };
