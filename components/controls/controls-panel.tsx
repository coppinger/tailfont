"use client";

import type { GoogleFont, RatioKey, StepOverrides, ComputedStep } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import { FontSelector } from "./font-selector";
import { FontPreview } from "./font-preview";
import { ScaleControls } from "./scale-controls";
import { StepTuner } from "./step-tuner";

interface ControlsPanelProps {
  selectedFont: GoogleFont;
  onFontChange: (font: GoogleFont) => void;
  baseSize: number;
  onBaseSizeChange: (size: number) => void;
  ratioKey: RatioKey;
  onRatioKeyChange: (key: RatioKey) => void;
  snapTo4px: boolean;
  onSnapTo4pxChange: (snap: boolean) => void;
  stepOverrides: StepOverrides;
  onStepOverridesChange: (overrides: StepOverrides) => void;
  computedScale: ComputedStep[];
}

export function ControlsPanel({
  selectedFont,
  onFontChange,
  baseSize,
  onBaseSizeChange,
  ratioKey,
  onRatioKeyChange,
  snapTo4px,
  onSnapTo4pxChange,
  stepOverrides,
  onStepOverridesChange,
  computedScale,
}: ControlsPanelProps) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-lg font-semibold text-zinc-100">Type Scale Generator</h1>
        <p className="text-sm text-zinc-400">Design your Tailwind type system</p>
      </div>
      <Separator className="bg-zinc-800" />
      <FontSelector selectedFont={selectedFont} onFontChange={onFontChange} />
      <FontPreview fontFamily={selectedFont.family} />
      <Separator className="bg-zinc-800" />
      <ScaleControls
        baseSize={baseSize}
        onBaseSizeChange={onBaseSizeChange}
        ratioKey={ratioKey}
        onRatioKeyChange={onRatioKeyChange}
        snapTo4px={snapTo4px}
        onSnapTo4pxChange={onSnapTo4pxChange}
      />
      <Separator className="bg-zinc-800" />
      <StepTuner
        stepOverrides={stepOverrides}
        onStepOverridesChange={onStepOverridesChange}
        computedScale={computedScale}
      />
    </div>
  );
}
