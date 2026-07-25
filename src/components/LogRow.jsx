import { useState, useCallback } from "react";
import { MONO, C } from "../constants";
import { previewText } from "../utils";
import TypeChip from "./TypeChip";
import DumpContent from "./DumpContent";

const ChevronIcon = ({ up }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {up ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
  </svg>
);

export default function LogRow({ entry }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const preview = previewText(entry.content);
  const hasContent = preview.trim().length > 0;
  const lineCount = preview.trim().split("\n").length;
  const showGradient = lineCount > 3;

  const onClick = useCallback(() => {
    if (hasContent) setExpanded(v => !v);
  }, [hasContent]);

  const handleCopy = useCallback((e) => {
    e.stopPropagation();
    const jsonString = JSON.stringify(entry, null, 2);
    navigator.clipboard.writeText(jsonString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  }, [entry]);

  return (
    <div
      onClick={onClick}
      style={{
        borderBottom: `1px solid ${C.border}`,
        cursor: hasContent ? "pointer" : "default",
        background: expanded ? "#FAFBFC" : "#FFFFFF",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => !expanded && hasContent && (e.currentTarget.style.background = "#FAFBFC")}
      onMouseLeave={(e) => !expanded && (e.currentTarget.style.background = "#FFFFFF")}
    >
      <div style={{ display: "grid", gridTemplateColumns: "110px 80px 1fr auto", alignItems: "start", padding: "12px 20px", gap: 12 }}>

        <div style={{ fontFamily: MONO, fontSize: 11, color: C.textDim, lineHeight: 1.5, letterSpacing: "0.01em" }}>
          {entry.ts}
        </div>

        <div>{entry.type && <TypeChip type={entry.type} />}</div>

        <div style={{ minWidth: 0 }}>
          {hasContent && !expanded && (
            <div style={{ position: "relative" }}>
              <div style={{ fontFamily: MONO, fontSize: 11.5, color: C.textDim, lineHeight: 1.65, maxHeight: "calc(1.65em * 3)", overflow: "hidden", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {preview}
              </div>
              {showGradient && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1.6em", background: `linear-gradient(transparent, #FFFFFF)`, pointerEvents: "none" }} />}
            </div>
          )}
          {hasContent && expanded && (
            <div style={{ paddingTop: 6 }}>
              <DumpContent c={entry.content} />
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4, paddingTop: 2 }}>
          {/* Copy button */}
          <button
            onClick={handleCopy}
            title="Copy full JSON"
            style={{
              width: 24, height: 24,
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: 4,
              background: copied ? "#ECFDF5" : "transparent",
              color: copied ? "#059669" : C.textDim,
              border: `1px solid ${copied ? "#A7F3D0" : "transparent"}`,
              cursor: "pointer",
              transition: "all 0.15s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => { if (!copied) { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.border; } }}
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

          {/* Chevron */}
          {hasContent && (
            <div style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, background: expanded ? C.surface : "transparent", color: C.textDim, transition: "all 0.15s" }}>
              <ChevronIcon up={expanded} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
