import { useMemo, useState } from "react";
import type { ConsoleEntry } from "../types";

const uid = () => Math.random().toString(36).slice(2);

const defaultCode = `function setup() {
  createCanvas(420, 280);
}

function draw() {
  background(30);
  fill(255);
  circle(mouseX, mouseY, 40);
}
`;

export function useSketchState() {
  const [code, setCode] = useState<string>(defaultCode);
  const [iframeKey, setIframeKey] = useState<string>(() => uid());
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);

  const run = () => {
    setConsoleEntries([]);
    setIframeKey(uid()); // force fresh iframe load
  };

  const stop = () => {
    // "Stop" = unload the iframe by changing key and rendering blank runner
    setConsoleEntries([]);
    setIframeKey(uid());
  };

  const appendConsole = (kind: ConsoleEntry["kind"], args: unknown[]) => {
    setConsoleEntries((prev) => [
      ...prev,
      { id: uid(), kind, args, ts: Date.now() },
    ]);
  };

  const value = useMemo(
    () => ({
      code,
      setCode,
      iframeKey,
      run,
      stop,
      consoleEntries,
      appendConsole,
    }),
    [code, iframeKey, consoleEntries]
  );

  return value;
}
