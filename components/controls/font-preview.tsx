"use client";

import type { FontFamilies } from "@/lib/types";

interface FontPairPreviewProps {
  fontFamilies: FontFamilies;
}

export function FontPairPreview({ fontFamilies }: FontPairPreviewProps) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-[var(--surface-0)] border border-[var(--border)]">
      {/* Warm gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--amber-glow)] via-transparent to-transparent" />

      <div className="relative p-5">
        {/* Heading specimen */}
        <p
          className="text-[32px] leading-[1.1] tracking-tight text-[var(--foreground)]"
          style={{ fontFamily: fontFamilies.heading }}
        >
          Heading
        </p>

        {/* Body specimen */}
        <p
          className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]"
          style={{ fontFamily: fontFamilies.body }}
        >
          Body text that pairs with the heading above to form a cohesive type system.
        </p>

        {/* Mono specimen */}
        <div className="mt-3 border-t border-[var(--border)] pt-3">
          <code
            className="text-[11px] text-[var(--amber-dim)] bg-[var(--surface-2)] px-1.5 py-0.5 rounded"
            style={{ fontFamily: fontFamilies.mono }}
          >
            const scale = 1.125;
          </code>
        </div>
      </div>
    </div>
  );
}
