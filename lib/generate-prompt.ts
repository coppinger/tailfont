import type { ComputedStep, FontSelection } from "./types";
import { SHADCN_COMPONENT_MAP, getFontRoleForStep } from "./constants";

export function generatePrompt(
  steps: ComputedStep[],
  fonts: FontSelection,
  configAdded: boolean
): string {
  const scaleTable = steps
    .map(
      (s) =>
        `| ${s.name.padEnd(12)} | text-${s.twClass.padEnd(4)} | ${String(s.sizePx).padStart(6)}px | ${String(s.sizeRem).padStart(7)}rem | ${String(s.weight).padStart(3)} | ${String(s.lineHeight).padStart(4)} | ${s.letterSpacing === 0 ? "     0" : String(s.letterSpacing).padStart(6)}em | ${getFontRoleForStep(s.name).padEnd(7)} |`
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
    ? `The @theme block in your CSS has already been updated with the custom fontSize scale below. Use the standard Tailwind text-{size} classes (e.g. text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, etc.) — they map to the custom scale values.`
    : `IMPORTANT: Before using this type scale, add the accompanying @theme block to your CSS. The text-{size} classes below refer to the custom scale values defined in that theme block.`;

  return `# Type Scale System

## Fonts
- Body font (caption → subheading): ${fonts.body.family}
- Heading font (heading-sm → display-lg): ${fonts.heading.family}
- Monospace font (code elements): ${fonts.mono.family}

Use \`font-body\` for body steps, \`font-heading\` for heading steps, and \`font-mono\` for code.

## ${configSection}

## Scale

| Step         | Class     |   Size px |    Size rem | Wt  |  LH | Spacing | Role    |
|--------------|-----------|-----------|-------------|-----|-----|---------|---------|
${scaleTable}

## ShadCN Component Mapping

Apply these type scale steps to ShadCN components:

${componentMapping}

## Usage Guidelines

- Use semantic step names (caption, body, heading, etc.) when discussing type choices
- Body text (body-sm, body) should use weights 400–500 for readability
- Headings (heading-sm through display-lg) use heavier weights and tighter line-heights
- Negative letter-spacing on headings improves visual density at large sizes
- Positive letter-spacing on captions/footnotes improves readability at small sizes
- Apply \`font-body\` to body-role steps and \`font-heading\` to heading-role steps
- Use \`font-mono\` for code blocks, inline code, and technical content`;
}
