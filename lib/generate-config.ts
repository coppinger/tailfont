import type { ComputedStep } from "./types";

export function generateConfig(
  steps: ComputedStep[],
  fontFamily: string
): string {
  const fontSizeEntries = steps.map((s) => {
    const rem = `${s.sizeRem}rem`;
    const opts: string[] = [];
    opts.push(`lineHeight: '${s.lineHeight}'`);
    opts.push(`fontWeight: '${s.weight}'`);
    if (s.letterSpacing !== 0) {
      opts.push(`letterSpacing: '${s.letterSpacing}em'`);
    }
    return `      '${s.twClass}': ['${rem}', { ${opts.join(", ")} }]`;
  });

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    fontFamily: {
      sans: ['${fontFamily}', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    fontSize: {
${fontSizeEntries.join(",\n")}
    },
  },
};`;
}
