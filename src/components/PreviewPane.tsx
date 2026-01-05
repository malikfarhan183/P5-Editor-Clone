import { useEffect, useMemo } from "react";
import type { RunResultMessage } from "../types";
import { buildSrcDoc } from "../runner/buildSrcDoc";

type Props = {
  iframeKey: string;
  code: string;
  onMessage: (msg: RunResultMessage) => void;
};

export function PreviewPane({ iframeKey, code, onMessage }: Props) {
  const srcDoc = useMemo(() => buildSrcDoc({ userCode: code }), [code]);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const data = event.data as RunResultMessage;
      if (!data || typeof data !== "object") return;
      if (data.type !== "console" && data.type !== "runtime-error") return;
      onMessage(data);
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [onMessage]);

  return (
    <iframe
      key={iframeKey}
      title="preview"
      sandbox="allow-scripts allow-pointer-lock allow-downloads"
      style={{ width: "100%", height: "100%", border: "0", background: "#111" }}
      srcDoc={srcDoc}
    />
  );
}
