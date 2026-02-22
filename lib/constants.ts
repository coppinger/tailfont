import type { ScaleStepDef, RatioPreset, StepOverrides, FontRole } from "./types";

export const SCALE_STEPS: ScaleStepDef[] = [
  { name: "caption", twClass: "xs", power: -2 },
  { name: "footnote", twClass: "sm", power: -1 },
  { name: "body-sm", twClass: "base", power: 0 },
  { name: "body", twClass: "lg", power: 1 },
  { name: "subheading", twClass: "xl", power: 2 },
  { name: "heading-sm", twClass: "2xl", power: 3 },
  { name: "heading", twClass: "3xl", power: 4 },
  { name: "heading-lg", twClass: "4xl", power: 5 },
  { name: "display-sm", twClass: "5xl", power: 6 },
  { name: "display", twClass: "6xl", power: 7 },
  { name: "display-lg", twClass: "7xl", power: 8 },
];

export const RATIO_PRESETS: RatioPreset[] = [
  { key: "minorSecond", label: "Minor Second", value: 1.067 },
  { key: "majorSecond", label: "Major Second", value: 1.125 },
  { key: "minorThird", label: "Minor Third", value: 1.2 },
  { key: "majorThird", label: "Major Third", value: 1.25 },
  { key: "perfectFourth", label: "Perfect Fourth", value: 1.333 },
  { key: "augmentedFourth", label: "Augmented Fourth", value: 1.414 },
  { key: "perfectFifth", label: "Perfect Fifth", value: 1.5 },
  { key: "goldenRatio", label: "Golden Ratio", value: 1.618 },
];

export const DEFAULT_STEP_OVERRIDES: StepOverrides = {
  caption: { weight: 400, lineHeight: 1.4, letterSpacing: 0.02 },
  footnote: { weight: 400, lineHeight: 1.5, letterSpacing: 0.01 },
  "body-sm": { weight: 400, lineHeight: 1.6, letterSpacing: 0 },
  body: { weight: 400, lineHeight: 1.6, letterSpacing: 0 },
  subheading: { weight: 600, lineHeight: 1.4, letterSpacing: -0.01 },
  "heading-sm": { weight: 600, lineHeight: 1.3, letterSpacing: -0.015 },
  heading: { weight: 700, lineHeight: 1.2, letterSpacing: -0.02 },
  "heading-lg": { weight: 700, lineHeight: 1.15, letterSpacing: -0.02 },
  "display-sm": { weight: 700, lineHeight: 1.1, letterSpacing: -0.025 },
  display: { weight: 800, lineHeight: 1.05, letterSpacing: -0.03 },
  "display-lg": { weight: 800, lineHeight: 1.0, letterSpacing: -0.03 },
};

const HEADING_STEPS = new Set([
  "heading-sm",
  "heading",
  "heading-lg",
  "display-sm",
  "display",
  "display-lg",
]);

export function getFontRoleForStep(stepName: string): FontRole {
  return HEADING_STEPS.has(stepName) ? "heading" : "body";
}

export const SHADCN_COMPONENT_MAP: Record<string, string> = {
  "Badge": "caption",
  "Button": "body-sm",
  "Input": "body-sm",
  "Label": "footnote",
  "Tooltip": "footnote",
  "Table cell": "body-sm",
  "Table header": "footnote",
  "Card title": "heading-sm",
  "Card description": "body-sm",
  "Dialog title": "heading-sm",
  "Dialog description": "body",
  "Alert title": "subheading",
  "Alert description": "body-sm",
  "Tabs trigger": "body-sm",
  "Navigation link": "body-sm",
  "Dropdown item": "body-sm",
  "Toast title": "subheading",
  "Toast description": "body-sm",
  "Command input": "body",
  "Command item": "body-sm",
};
