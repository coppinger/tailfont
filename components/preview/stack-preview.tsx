"use client";

import type { ComputedStep, FontFamilies } from "@/lib/types";
import { getFontRoleForStep } from "@/lib/constants";

interface StackPreviewProps {
  computedScale: ComputedStep[];
  fontFamilies: FontFamilies;
}

export function StackPreview({ computedScale, fontFamilies }: StackPreviewProps) {
  const reversed = [...computedScale].reverse();
  const maxPx = Math.max(...computedScale.map((s) => s.sizePx));

  return (
    <div className="flex flex-col">
      {reversed.map((step, i) => {
        const barWidth = (step.sizePx / maxPx) * 100;
        const fontFamily = fontFamilies[getFontRoleForStep(step.name)];

        return (
          <div
            key={step.name}
            className="group relative flex items-stretch border-b border-[var(--border)] last:border-b-0 transition-colors hover:bg-[var(--surface-1)]/50"
          >
            {/* Ruler tick */}
            <div className="w-8 shrink-0 flex flex-col items-center justify-center border-r border-[var(--border)]">
              <div className="w-3 h-px bg-[var(--muted-foreground)]/30" />
            </div>

            {/* Content */}
            <div className="flex-1 py-4 pl-4 pr-6">
              {/* Metadata row */}
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-medium text-[var(--foreground)]">
                  {step.name}
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-foreground)]">
                  text-{step.twClass}
                </span>
                <div className="flex-1" />
                <span className="text-[10px] font-mono text-[var(--amber-dim)] tabular-nums">
                  {step.sizePx}px
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-foreground)] tabular-nums">
                  {step.weight}
                </span>
                <span className="text-[10px] font-mono text-[var(--muted-foreground)] tabular-nums">
                  {step.lineHeight}
                </span>
              </div>

              {/* Size bar indicator */}
              <div className="mb-2 h-[3px] rounded-full bg-[var(--surface-2)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${barWidth}%`,
                    background: `linear-gradient(90deg, oklch(0.65 0.14 55 / ${0.15 + (barWidth / 100) * 0.5}), oklch(0.75 0.16 55 / ${0.1 + (barWidth / 100) * 0.3}))`,
                  }}
                />
              </div>

              {/* Specimen */}
              <p
                className="text-[var(--foreground)] break-words transition-colors"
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
          </div>
        );
      })}
    </div>
  );
}
