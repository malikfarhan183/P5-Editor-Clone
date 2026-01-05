export function buildSrcDoc(params: { userCode: string; p5CdnUrl?: string }) {
  const p5Url =
    params.p5CdnUrl ?? "https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js";

  // IMPORTANT:
  // - We keep everything inside the iframe.
  // - We forward console + runtime errors to the parent.
  // - We inject user code last.
  return `<!doctype html>
  <html lang="en">
	<head>
	  <meta charset="UTF-8" />
	  <meta name="viewport" content="width=device-width,initial-scale=1" />
  
	  <!-- Optional CSP: loosen/tighten as needed -->
	  <meta http-equiv="Content-Security-Policy"
		content="
		  default-src 'none';
		  script-src 'unsafe-inline' ${new URL(p5Url).origin};
		  style-src 'unsafe-inline';
		  img-src data: blob:;
		  connect-src https:;
		  font-src https:;
		" />
  
	  <style>
		html, body { margin: 0; padding: 0; background: #111; color: #eee; }
		canvas { display: block; }
		#root { width: 100vw; height: 100vh; overflow: hidden; }
		.overlay-error {
		  position: fixed; inset: 0; padding: 12px;
		  background: rgba(0,0,0,.85); color: #ffb4b4;
		  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
		  white-space: pre-wrap;
		}
	  </style>
	</head>
	<body>
	  <div id="root"></div>
  
	  <script>
		// Bridge console.* to parent
		(function() {
		  const send = (payload) => parent.postMessage(payload, "*");
  
		  ["log","warn","error"].forEach((kind) => {
			const original = console[kind].bind(console);
			console[kind] = (...args) => {
			  try { send({ type: "console", kind, args }); } catch (e) {}
			  original(...args);
			};
		  });
  
		  window.addEventListener("error", (event) => {
			send({ type: "runtime-error", message: event.message, stack: event.error && event.error.stack });
			renderOverlay(event.message, event.error && event.error.stack);
		  });
  
		  window.addEventListener("unhandledrejection", (event) => {
			const msg = event.reason && event.reason.message ? event.reason.message : String(event.reason);
			const stack = event.reason && event.reason.stack ? event.reason.stack : undefined;
			send({ type: "runtime-error", message: msg, stack });
			renderOverlay(msg, stack);
		  });
  
		  function renderOverlay(message, stack) {
			const div = document.createElement("div");
			div.className = "overlay-error";
			div.textContent = "[Runtime Error]\\n\\n" + message + (stack ? "\\n\\n" + stack : "");
			document.body.appendChild(div);
		  }
		})();
	  </script>
  
	  <script src="${p5Url}"></script>
  
	  <script>
		// User code injection (as-is)
		try {
		  ${params.userCode}
		} catch (e) {
		  console.error(e);
		  throw e;
		}
	  </script>
	</body>
  </html>`;
}
