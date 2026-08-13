import { useState } from 'react';

export function ProblemBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2 bg-white/[0.04] border-b border-vr-border text-[11px] text-vr-muted">
      <div className="flex items-center gap-3 min-w-0">
        <span className="shrink-0 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-medium uppercase tracking-wider text-[10px]">Free</span>
        <span className="truncate">
          Percy costs $399/mo. BackstopJS requires Node + Puppeteer. This runs pixel-diff comparison in your browser using Python (Pyodide) — adjust thresholds, draw ignore regions, learn visual testing hands-on. No install, no account.
        </span>
      </div>
      <button onClick={() => setDismissed(true)} className="shrink-0 text-vr-muted hover:text-vr-text cursor-pointer" aria-label="Dismiss">✕</button>
    </div>
  );
}
