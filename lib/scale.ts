import type { ComputedStep, StepOverrides } from "./types";
import { SCALE_STEPS } from "./constants";

function snapTo4px(value: number): number {
  return Math.round(value / 4) * 4;
}

export function computeScale(
  baseSize: number,
  ratio: number,
  snap: boolean,
  overrides: StepOverrides
): ComputedStep[] {
  return SCALE_STEPS.map((step) => {
    let sizePx = baseSize * Math.pow(ratio, step.power);
    if (snap) {
      sizePx = snapTo4px(sizePx);
      if (sizePx < 4) sizePx = 4;
    }
    sizePx = Math.round(sizePx * 100) / 100;
    const sizeRem = Math.round((sizePx / 16) * 10000) / 10000;
    const override = overrides[step.name];

    return {
      name: step.name,
      twClass: step.twClass,
      power: step.power,
      sizePx,
      sizeRem,
      weight: override?.weight ?? 400,
      lineHeight: override?.lineHeight ?? 1.5,
      letterSpacing: override?.letterSpacing ?? 0,
    };
  });
}
