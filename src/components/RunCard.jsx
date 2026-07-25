import { memo, useState, useCallback } from "react";
import { MONO, C } from "../constants";
import LogRow from "./LogRow";

const PREVIEW_LIMIT = 5;

export default memo(function RunCard({ run, onOpen }) {
  const preview = run.entries.slice(0, PREVIEW_LIMIT);
  const hasMore = run.entries.length > PREVIEW_LIMIT;
  const [copied, setCopied] = useState(false);

  const handleCopyAll = useCallback((e) => {
    e.stopPropagation();
    const jsonString = JSON.stringify(run, null, 2);
    navigator.clipboard.writeText(jsonString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error("Failed to copy:", err));
  }, [run]);

  return (
    <div style={{ marginBottom: 16, background: "#FFFFFF", border: `1px solid ${C.border}`, borderRadius: 8, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700, color: C.text }}>{run.runId}</span>
        <span style={{ fontFamily: MONO, fontSize: 12, color: C.textDim, marginLeft: "auto", fontWeight: 500 }}>{run.age}</span>

        {/* Copy all logs button */}
        <button
          onClick={handleCopyAll}
          title="Copy all logs as JSON"
          style={{
            width: 26, height: 26,
            display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 4,
            background: copied ? "#ECFDF5" : "transparent",
            color: copied ? "#059669" : C.textDim,
            border: `1px solid ${copied ? "#A7F3D0" : "transparent"}`,
            cursor: "pointer",
            transition: "all 0.15s",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => { if (!copied) { e.currentTarget.style.background = C.surfaceHov; e.currentTarget.style.borderColor = C.border; } }}
          onMouseLeave={(e) => { if (!copied) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent"; } }}
        >
          {copied ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
      </div>

      {/* Entries preview */}
      <div>
        {preview.map((e, i) => <LogRow key={i} entry={e} />)}
      </div>

      {hasMore && (
        <button
          onClick={() => onOpen(run.runId)}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "10px 20px", fontFamily: MONO, fontSize: 12, fontWeight: 600, color: C.caret, background: C.surface, border: "none", borderTop: `1px solid ${C.border}`, cursor: "pointer", transition: "background 0.15s" }}
          onMouseOver={(e) => e.currentTarget.style.background = C.surfaceHov}
          onMouseOut={(e)  => e.currentTarget.style.background = C.surface}
        >
          Show all logs
        </button>
      )}
    </div>
  );
});
