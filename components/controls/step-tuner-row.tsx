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
    <AccordionItem value={step.name} className="border-zinc-800">
      <AccordionTrigger className="py-2 text-sm hover:no-underline">
        <div className="flex items-center gap-3 text-left">
          <span className="text-zinc-200 font-medium">{step.name}</span>
          <span className="text-xs font-mono text-zinc-500">
            text-{step.twClass}
          </span>
          <span className="text-xs font-mono text-orange-500/70">
            {step.sizePx}px
          </span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <div className="flex flex-col gap-4 pt-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-zinc-400">Weight</Label>
              <span className="text-xs font-mono text-zinc-500">
                {override.weight}
              </span>
            </div>
            <Slider
              value={[override.weight]}
              onValueChange={([v]) =>
                onChange({ ...override, weight: v })
              }
              min={100}
              max={900}
              step={100}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-zinc-400">Line Height</Label>
              <span className="text-xs font-mono text-zinc-500">
                {override.lineHeight.toFixed(2)}
              </span>
            </div>
            <Slider
              value={[override.lineHeight]}
              onValueChange={([v]) =>
                onChange({ ...override, lineHeight: Math.round(v * 100) / 100 })
              }
              min={0.8}
              max={2.0}
              step={0.05}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-zinc-400">Letter Spacing</Label>
              <span className="text-xs font-mono text-zinc-500">
                {override.letterSpacing.toFixed(3)}em
              </span>
            </div>
            <Slider
              value={[override.letterSpacing]}
              onValueChange={([v]) =>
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
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
