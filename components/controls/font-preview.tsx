"use client";

interface FontPreviewProps {
  fontFamily: string;
}

export function FontPreview({ fontFamily }: FontPreviewProps) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-[var(--surface-0)] border border-[var(--border)]">
      {/* Warm gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--amber-glow)] via-transparent to-transparent" />

      <div className="relative p-5">
        {/* Large specimen */}
        <div className="flex items-baseline gap-3">
          <p
            className="text-[56px] leading-[1] tracking-tight text-[var(--foreground)]"
            style={{ fontFamily }}
          >
            Aa
          </p>
          <p
            className="text-[32px] leading-[1] tracking-tight text-[var(--foreground)]/30"
            style={{ fontFamily }}
          >
            Bb
          </p>
        </div>

        {/* Weight samples */}
        <div className="mt-3 flex gap-4" style={{ fontFamily }}>
          {[
            { label: "Light", weight: 300 },
            { label: "Regular", weight: 400 },
            { label: "Medium", weight: 500 },
            { label: "Bold", weight: 700 },
          ].map((w) => (
            <span
              key={w.label}
              className="text-xs text-[var(--muted-foreground)]"
              style={{ fontWeight: w.weight }}
            >
              {w.label}
            </span>
          ))}
        </div>

        {/* Character set */}
        <div className="mt-3 border-t border-[var(--border)] pt-3">
          <p
            className="text-[10px] text-[var(--muted-foreground)]/60 leading-relaxed tracking-wide font-mono"
            style={{ fontFamily }}
          >
            ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </p>
          <p
            className="text-[10px] text-[var(--muted-foreground)]/60 leading-relaxed tracking-wide font-mono"
            style={{ fontFamily }}
          >
            abcdefghijklmnopqrstuvwxyz
          </p>
          <p
            className="text-[10px] text-[var(--muted-foreground)]/60 leading-relaxed tracking-wide font-mono"
            style={{ fontFamily }}
          >
            0123456789 !@#$%&amp;*()
          </p>
        </div>
      </div>
    </div>
  );
}
