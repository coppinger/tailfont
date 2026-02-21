"use client";

import { useMemo } from "react";

interface ConfigOutputProps {
  themeSnippet: string;
}

function highlightLine(line: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let key = 0;

  // Comment lines
  const trimmed = line.trimStart();
  if (trimmed.startsWith("/*") || trimmed.startsWith("*") || trimmed.startsWith("*/")) {
    parts.push(<span key={key++} className="syntax-comment">{line}</span>);
    return parts;
  }

  // At-rule line (@theme)
  if (trimmed.startsWith("@")) {
    const atMatch = trimmed.match(/^(@\w+)/);
    if (atMatch) {
      const indent = line.slice(0, line.indexOf("@"));
      parts.push(<span key={key++}>{indent}</span>);
      parts.push(<span key={key++} className="syntax-keyword">{atMatch[1]}</span>);
      const rest = line.slice(indent.length + atMatch[1].length);
      if (rest) {
        // Handle opening brace on same line
        const braceIdx = rest.indexOf("{");
        if (braceIdx !== -1) {
          parts.push(<span key={key++}>{rest.slice(0, braceIdx)}</span>);
          parts.push(<span key={key++} className="syntax-bracket">{"{"}</span>);
          parts.push(<span key={key++}>{rest.slice(braceIdx + 1)}</span>);
        } else {
          parts.push(<span key={key++}>{rest}</span>);
        }
      }
      return parts;
    }
  }

  // Closing brace
  if (trimmed === "}") {
    const indent = line.slice(0, line.indexOf("}"));
    parts.push(<span key={key++}>{indent}</span>);
    parts.push(<span key={key++} className="syntax-bracket">{"}"}</span>);
    return parts;
  }

  // CSS custom property lines: `  --text-sm: 0.825rem;`
  const propMatch = line.match(/^(\s*)(--[\w-]+)(:)(.+)(;)$/);
  if (propMatch) {
    const [, indent, prop, colon, value, semi] = propMatch;
    parts.push(<span key={key++}>{indent}</span>);
    parts.push(<span key={key++} className="syntax-property">{prop}</span>);
    parts.push(<span key={key++}>{colon}</span>);
    parts.push(<span key={key++} className="syntax-string">{value}</span>);
    parts.push(<span key={key++}>{semi}</span>);
    return parts;
  }

  // Fallback: plain text
  parts.push(<span key={key++}>{line}</span>);
  return parts;
}

export function ConfigOutput({ themeSnippet }: ConfigOutputProps) {
  const lines = useMemo(() => themeSnippet.split("\n"), [themeSnippet]);

  return (
    <pre className="rounded-lg bg-[var(--surface-0)] overflow-x-auto border border-[var(--border)]">
      <code className="text-[13px] font-mono leading-[1.7] block">
        {lines.map((line, i) => (
          <div key={i} className="flex hover:bg-[var(--surface-2)]/30 transition-colors">
            <span className="select-none w-10 shrink-0 text-right pr-4 text-[var(--muted-foreground)]/30 tabular-nums text-[11px] leading-[1.85]">
              {i + 1}
            </span>
            <span className="text-[var(--foreground)]/80 flex-1 pr-4">
              {highlightLine(line)}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
}
