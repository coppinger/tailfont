"use client";

import type { StepOverrides, ComputedStep } from "@/lib/types";
import { Accordion } from "@/components/ui/accordion";
import { StepTunerRow } from "./step-tuner-row";

interface StepTunerProps {
  stepOverrides: StepOverrides;
  onStepOverridesChange: (overrides: StepOverrides) => void;
  computedScale: ComputedStep[];
}

export function StepTuner({
  stepOverrides,
  onStepOverridesChange,
  computedScale,
}: StepTunerProps) {
  return (
    <Accordion type="multiple" className="w-full">
      {computedScale.map((step) => (
        <StepTunerRow
          key={step.name}
          step={step}
          override={stepOverrides[step.name]}
          onChange={(override) =>
            onStepOverridesChange({
              ...stepOverrides,
              [step.name]: override,
            })
          }
        />
      ))}
    </Accordion>
  );
}
