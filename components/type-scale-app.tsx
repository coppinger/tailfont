"use client";

import { useState, useMemo } from "react";
import type { RatioKey, StepOverrides } from "@/lib/types";
import { RATIO_PRESETS, DEFAULT_STEP_OVERRIDES } from "@/lib/constants";
import { GOOGLE_FONTS } from "@/lib/fonts";
import { computeScale } from "@/lib/scale";
import { generateConfig } from "@/lib/generate-config";
import { generatePrompt } from "@/lib/generate-prompt";
import { useGoogleFont } from "@/hooks/use-google-font";
import { ControlsPanel } from "@/components/controls/controls-panel";
import { PreviewPanel } from "@/components/preview/preview-panel";
import { OutputPanel } from "@/components/output/output-panel";

export function TypeScaleApp() {
  const [selectedFont, setSelectedFont] = useState(GOOGLE_FONTS[0]);
  const [baseSize, setBaseSize] = useState(16);
  const [ratioKey, setRatioKey] = useState<RatioKey>("majorSecond");
  const [snapTo4px, setSnapTo4px] = useState(false);
  const [stepOverrides, setStepOverrides] =
    useState<StepOverrides>(DEFAULT_STEP_OVERRIDES);
  const [previewTab, setPreviewTab] = useState("stack");
  const [outputTab, setOutputTab] = useState("config");
  const [configAdded, setConfigAdded] = useState(false);

  useGoogleFont(selectedFont.family, selectedFont.weights);

  const ratio = useMemo(
    () => RATIO_PRESETS.find((r) => r.key === ratioKey)?.value ?? 1.125,
    [ratioKey]
  );

  const computedScale = useMemo(
    () => computeScale(baseSize, ratio, snapTo4px, stepOverrides),
    [baseSize, ratio, snapTo4px, stepOverrides]
  );

  const themeSnippet = useMemo(
    () => generateConfig(computedScale, selectedFont.family, selectedFont.category),
    [computedScale, selectedFont.family, selectedFont.category]
  );

  const promptText = useMemo(
    () => generatePrompt(computedScale, selectedFont.family, configAdded),
    [computedScale, selectedFont.family, configAdded]
  );

  return (
    <div className="grid h-screen grid-rows-[1fr_auto] grid-cols-[380px_1fr] overflow-hidden bg-[var(--surface-0)]">
      {/* Controls — left panel */}
      <div className="animate-fade-in-up row-start-1 col-start-1 overflow-y-auto border-r border-[var(--border)] bg-[var(--surface-1)]"
           style={{ animationDelay: "0ms" }}>
        <ControlsPanel
          selectedFont={selectedFont}
          onFontChange={setSelectedFont}
          baseSize={baseSize}
          onBaseSizeChange={setBaseSize}
          ratioKey={ratioKey}
          onRatioKeyChange={setRatioKey}
          snapTo4px={snapTo4px}
          onSnapTo4pxChange={setSnapTo4px}
          stepOverrides={stepOverrides}
          onStepOverridesChange={setStepOverrides}
          computedScale={computedScale}
        />
      </div>

      {/* Preview — right panel */}
      <div className="animate-fade-in-up row-start-1 col-start-2 overflow-y-auto dot-grid"
           style={{ animationDelay: "80ms" }}>
        <PreviewPanel
          computedScale={computedScale}
          fontFamily={selectedFont.family}
          previewTab={previewTab}
          onPreviewTabChange={setPreviewTab}
        />
      </div>

      {/* Output — bottom panel */}
      <div className="animate-fade-in-up row-start-2 col-span-2 border-t border-[var(--border)] bg-[var(--surface-1)]"
           style={{ animationDelay: "160ms" }}>
        <OutputPanel
          themeSnippet={themeSnippet}
          promptText={promptText}
          outputTab={outputTab}
          onOutputTabChange={setOutputTab}
          configAdded={configAdded}
          onConfigAddedChange={setConfigAdded}
        />
      </div>
    </div>
  );
}
