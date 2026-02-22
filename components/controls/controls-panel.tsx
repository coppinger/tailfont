"use client";

import type { GoogleFont, RatioKey, StepOverrides, ComputedStep, FontSelection, FontFamilies } from "@/lib/types";
import { FontSelector } from "./font-selector";
import { FontPairPreview } from "./font-preview";
import { ScaleControls } from "./scale-controls";
import { StepTuner } from "./step-tuner";

interface ControlsPanelProps {
  fonts: FontSelection;
  onFontsChange: (fonts: FontSelection) => void;
  fontFamilies: FontFamilies;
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
  fonts,
  onFontsChange,
  fontFamilies,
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
  const updateFont = (role: keyof FontSelection) => (font: GoogleFont) => {
    onFontsChange({ ...fonts, [role]: font });
  };

  return (
    <div className="flex flex-col">
      {/* Header / brand */}
      <div className="px-6 pt-6 pb-5 border-b border-[var(--border)]">
        <div className="flex items-baseline gap-2">
          <h1
            className="text-2xl tracking-tight text-[var(--foreground)]"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Type Scale
          </h1>
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[var(--amber-dim)]">
            Generator
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Design your Tailwind type system
        </p>
      </div>

      {/* Section: Font */}
      <div className="px-6 py-5 border-b border-[var(--border)]">
        <SectionLabel>Typeface</SectionLabel>
        <div className="mt-3 flex flex-col gap-2">
          <FontSelector selectedFont={fonts.body} onFontChange={updateFont("body")} label="Body" />
          <FontSelector selectedFont={fonts.heading} onFontChange={updateFont("heading")} label="Heading" />
          <FontSelector selectedFont={fonts.mono} onFontChange={updateFont("mono")} label="Mono" filterCategory="mono" />
          <div className="mt-2">
            <FontPairPreview fontFamilies={fontFamilies} />
          </div>
        </div>
      </div>

      {/* Section: Scale */}
      <div className="px-6 py-5 border-b border-[var(--border)]">
        <SectionLabel>Scale</SectionLabel>
        <div className="mt-3">
          <ScaleControls
            baseSize={baseSize}
            onBaseSizeChange={onBaseSizeChange}
            ratioKey={ratioKey}
            onRatioKeyChange={onRatioKeyChange}
            snapTo4px={snapTo4px}
            onSnapTo4pxChange={onSnapTo4pxChange}
          />
        </div>
      </div>

      {/* Section: Per-step */}
      <div className="px-6 py-5">
        <SectionLabel>Per-Step Tuning</SectionLabel>
        <div className="mt-3">
          <StepTuner
            stepOverrides={stepOverrides}
            onStepOverridesChange={onStepOverridesChange}
            computedScale={computedScale}
          />
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
        {children}
      </span>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
  );
}
