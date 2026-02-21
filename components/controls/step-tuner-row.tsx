"use client";

import type { ComputedStep, StepOverride } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface StepTunerRowProps {
  step: ComputedStep;
  override: StepOverride;
  onChange: (override: StepOverride) => void;
}

export function StepTunerRow({ step, override, onChange }: StepTunerRowProps) {
  return (
    <AccordionItem value={step.name} className="border-[var(--border)]">
      <AccordionTrigger className="py-2.5 text-sm hover:no-underline group/row">
        <div className="flex items-center gap-2 text-left min-w-0">
          <span className="text-[var(--foreground)] font-medium text-sm truncate">
            {step.name}
          </span>
          <span className="text-[10px] font-mono text-[var(--muted-foreground)] shrink-0">
            text-{step.twClass}
          </span>
          <span className="ml-auto text-[10px] font-mono text-[var(--amber-dim)] tabular-nums shrink-0">
            {step.sizePx}px
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <div className="flex flex-col gap-4 pt-1 rounded-lg bg-[var(--surface-0)] p-3">
          <SliderField
            label="Weight"
            value={override.weight}
            displayValue={String(override.weight)}
            onChange={(v) => onChange({ ...override, weight: v })}
            min={100}
            max={900}
            step={100}
          />
          <SliderField
            label="Line Height"
            value={override.lineHeight}
            displayValue={override.lineHeight.toFixed(2)}
            onChange={(v) =>
              onChange({ ...override, lineHeight: Math.round(v * 100) / 100 })
            }
            min={0.8}
            max={2.0}
            step={0.05}
          />
          <SliderField
            label="Letter Spacing"
            value={override.letterSpacing}
            displayValue={`${override.letterSpacing.toFixed(3)}em`}
            onChange={(v) =>
              onChange({
                ...override,
                letterSpacing: Math.round(v * 1000) / 1000,
              })
            }
            min={-0.05}
            max={0.1}
            step={0.005}
          />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

function SliderField({
  label,
  value,
  displayValue,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  displayValue: string;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label className="text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
          {label}
        </Label>
        <span className="text-[10px] font-mono text-[var(--amber-dim)] tabular-nums">
          {displayValue}
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
      />
    </div>
  );
}
