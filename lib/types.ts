export type FontCategory = "sans-serif" | "serif" | "mono";

export interface GoogleFont {
  family: string;
  category: FontCategory;
  weights: number[];
}

export type RatioKey =
  | "minorSecond"
  | "majorSecond"
  | "minorThird"
  | "majorThird"
  | "perfectFourth"
  | "augmentedFourth"
  | "perfectFifth"
  | "goldenRatio";

export interface RatioPreset {
  key: RatioKey;
  label: string;
  value: number;
}

export interface ScaleStepDef {
  name: string;
  twClass: string;
  power: number;
}

export interface StepOverride {
  weight: number;
  lineHeight: number;
  letterSpacing: number;
}

export type StepOverrides = Record<string, StepOverride>;

export interface ComputedStep {
  name: string;
  twClass: string;
  power: number;
  sizePx: number;
  sizeRem: number;
  weight: number;
  lineHeight: number;
  letterSpacing: number;
}
