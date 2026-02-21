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

  const configSnippet = useMemo(
    () => generateConfig(computedScale, selectedFont.family),
    [computedScale, selectedFont.family]
  );

  const promptText = useMemo(
    () => generatePrompt(computedScale, selectedFont.family, configAdded),
    [computedScale, selectedFont.family, configAdded]
  );

  return (
    <div className="grid h-screen grid-rows-[1fr_auto] grid-cols-[380px_1fr] overflow-hidden">
      <div className="row-start-1 col-start-1 overflow-y-auto border-r border-zinc-800 bg-zinc-900">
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
      <div className="row-start-1 col-start-2 overflow-y-auto">
        <PreviewPanel
          computedScale={computedScale}
          fontFamily={selectedFont.family}
          previewTab={previewTab}
          onPreviewTabChange={setPreviewTab}
        />
      </div>
      <div className="row-start-2 col-span-2 border-t border-zinc-800">
        <OutputPanel
          configSnippet={configSnippet}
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
