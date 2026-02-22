import type { ComputedStep, FontSelection } from "./types";
import { buildFontFamilyCSS } from "./fonts";

export function generateConfig(
  steps: ComputedStep[],
  fonts: FontSelection
): string {
  const lines: string[] = [];
  lines.push("@theme {");
  lines.push(`  --font-body: ${buildFontFamilyCSS(fonts.body)};`);
  lines.push(`  --font-heading: ${buildFontFamilyCSS(fonts.heading)};`);
  lines.push(`  --font-mono: ${buildFontFamilyCSS(fonts.mono)};`);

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
