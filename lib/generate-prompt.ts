import type { ComputedStep } from "./types";
import { SHADCN_COMPONENT_MAP } from "./constants";

export function generatePrompt(
  steps: ComputedStep[],
  fontFamily: string,
  configAdded: boolean
): string {
  const scaleTable = steps
    .map(
      (s) =>
        `| ${s.name.padEnd(12)} | text-${s.twClass.padEnd(4)} | ${String(s.sizePx).padStart(6)}px | ${String(s.sizeRem).padStart(7)}rem | ${String(s.weight).padStart(3)} | ${String(s.lineHeight).padStart(4)} | ${s.letterSpacing === 0 ? "     0" : String(s.letterSpacing).padStart(6)}em |`
    )
    .join("\n");

  const componentMapping = Object.entries(SHADCN_COMPONENT_MAP)
    .map(([comp, step]) => {
      const computed = steps.find((s) => s.name === step);
      if (!computed) return `- ${comp} → ${step}`;
      return `- ${comp} → ${step} (text-${computed.twClass}, ${computed.sizePx}px)`;
    })
    .join("\n");

  const configSection = configAdded
    ? `The tailwind.config.js has already been updated with the custom fontSize scale below. Use the standard Tailwind text-{size} classes (e.g. text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, etc.) — they map to the custom scale values.`
    : `IMPORTANT: Before using this type scale, add the accompanying tailwind.config.js snippet to your project. The text-{size} classes below refer to the custom scale values defined in that config.`;

  return `# Type Scale System

## Font
Font family: ${fontFamily}

## ${configSection}

## Scale

| Step         | Class     |   Size px |    Size rem | Wt  |  LH | Spacing |
|--------------|-----------|-----------|-------------|-----|-----|---------|
${scaleTable}

## ShadCN Component Mapping

Apply these type scale steps to ShadCN components:

${componentMapping}

## Usage Guidelines

- Use semantic step names (caption, body, heading, etc.) when discussing type choices
- Body text (body-sm, body) should use weights 400–500 for readability
- Headings (heading-sm through display-lg) use heavier weights and tighter line-heights
- Negative letter-spacing on headings improves visual density at large sizes
- Positive letter-spacing on captions/footnotes improves readability at small sizes`;
}
