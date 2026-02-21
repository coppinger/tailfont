import type { ComputedStep, FontCategory } from "./types";

const FALLBACKS: Record<FontCategory, string> = {
  "sans-serif": "ui-sans-serif, system-ui, sans-serif",
  serif: "ui-serif, Georgia, serif",
  mono: "ui-monospace, SFMono-Regular, monospace",
};

const CATEGORY_TOKEN: Record<FontCategory, string> = {
  "sans-serif": "sans",
  serif: "serif",
  mono: "mono",
};

export function generateConfig(
  steps: ComputedStep[],
  fontFamily: string,
  fontCategory: FontCategory
): string {
  const token = CATEGORY_TOKEN[fontCategory];
  const fallbacks = FALLBACKS[fontCategory];

  const lines: string[] = [];
  lines.push("@theme {");
  lines.push(`  --font-${token}: "${fontFamily}", ${fallbacks};`);

  for (const s of steps) {
    lines.push("");
    lines.push(`  --text-${s.twClass}: ${s.sizeRem}rem;`);
    lines.push(`  --text-${s.twClass}--line-height: ${s.lineHeight};`);
    lines.push(`  --text-${s.twClass}--font-weight: ${s.weight};`);
    if (s.letterSpacing !== 0) {
      lines.push(
        `  --text-${s.twClass}--letter-spacing: ${s.letterSpacing}em;`
      );
    }
  }

  lines.push("}");
  return lines.join("\n");
}
