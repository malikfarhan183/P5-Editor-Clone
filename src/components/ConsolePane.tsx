import type { ConsoleEntry } from "../types";

type Props = {
  entries: ConsoleEntry[];
};

export function ConsolePane({ entries }: Props) {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "#0b0b0b",
        color: "#eaeaea",
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
        fontSize: 12,
        overflow: "auto",
        padding: 10,
        boxSizing: "border-box",
      }}
    >
      {entries.length === 0 ? (
        <div style={{ opacity: 0.7 }}>Console output will appear here…</div>
      ) : (
        entries.map((e) => (
          <div key={e.id} style={{ marginBottom: 6 }}>
            <span style={{ opacity: 0.7 }}>[{e.kind}] </span>
            <span>{safeStringifyArgs(e.args)}</span>
          </div>
        ))
      )}
    </div>
  );
}

function safeStringifyArgs(args: unknown[]) {
  return args
    .map((a) => {
      if (typeof a === "string") return a;
      try {
        return JSON.stringify(a);
      } catch {
        return String(a);
      }
    })
    .join(" ");
}
