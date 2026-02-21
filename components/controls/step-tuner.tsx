"use client";

import type { StepOverrides, ComputedStep } from "@/lib/types";
import { Label } from "@/components/ui/label";
import {
  Accordion,
} from "@/components/ui/accordion";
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
    <div className="flex flex-col gap-2">
      <Label className="text-zinc-300">Per-Step Tuning</Label>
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
    </div>
  );
}
