import { CodeEditor } from "./CodeEditor";
import { PreviewPane } from "./PreviewPane";
import { ConsolePane } from "./ConsolePane";
import { Toolbar } from "./Toolbar";
import type { RunResultMessage } from "../types";
import { useCallback } from "react";
import { useSketchState } from "../state/useSketchState";

export function EditorShell() {
  const { code, setCode, iframeKey, run, stop, consoleEntries, appendConsole } =
    useSketchState();

  const handleRunnerMessage = useCallback(
    (msg: RunResultMessage) => {
      if (msg.type === "console") {
        appendConsole(msg.kind, msg.args);
      }
      if (msg.type === "runtime-error") {
        appendConsole("error", [msg.message, msg.stack].filter(Boolean));
      }
    },
    [appendConsole]
  );

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Toolbar onRun={run} onStop={stop} />

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <div style={{ borderRight: "1px solid #222" }}>
          <CodeEditor code={code} onChange={setCode} />
        </div>

        <div>
          <PreviewPane
            iframeKey={iframeKey}
            code={code}
            onMessage={handleRunnerMessage}
          />
        </div>
      </div>

      <div style={{ height: 180, borderTop: "1px solid #222" }}>
        <ConsolePane entries={consoleEntries} />
      </div>
    </div>
  );
}
