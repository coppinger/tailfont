"use client";

import type { ComputedStep } from "@/lib/types";

interface StackPreviewProps {
  computedScale: ComputedStep[];
  fontFamily: string;
}

export function StackPreview({ computedScale, fontFamily }: StackPreviewProps) {
  const reversed = [...computedScale].reverse();

  return (
    <div className="flex flex-col gap-6">
      {reversed.map((step) => (
        <div key={step.name} className="flex flex-col gap-1">
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-medium text-zinc-400 w-24 shrink-0">
              {step.name}
            </span>
            <span className="text-xs font-mono text-zinc-600">
              text-{step.twClass} · {step.sizePx}px · {step.weight} · {step.lineHeight}
            </span>
          </div>
          <p
            className="text-zinc-100 break-words"
            style={{
              fontFamily,
              fontSize: `${step.sizePx}px`,
              fontWeight: step.weight,
              lineHeight: step.lineHeight,
              letterSpacing: `${step.letterSpacing}em`,
            }}
          >
            The quick brown fox jumps over the lazy dog
          </p>
        </div>
      ))}
    </div>
  );
}
