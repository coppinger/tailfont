"use client";

import { useState, useMemo } from "react";
import type { RatioKey, StepOverrides, FontSelection, FontFamilies } from "@/lib/types";
import { RATIO_PRESETS, DEFAULT_STEP_OVERRIDES } from "@/lib/constants";
import { DEFAULT_FONT_SELECTION, buildFontFamilyCSS } from "@/lib/fonts";
import { computeScale } from "@/lib/scale";
import { generateConfig } from "@/lib/generate-config";
import { generatePrompt } from "@/lib/generate-prompt";
import { useGoogleFont } from "@/hooks/use-google-font";
import { ControlsPanel } from "@/components/controls/controls-panel";
import { PreviewPanel } from "@/components/preview/preview-panel";
import { OutputPanel } from "@/components/output/output-panel";
import { Dialog } from "@/components/ui/dialog";

export function TypeScaleApp() {
  const [fonts, setFonts] = useState<FontSelection>(DEFAULT_FONT_SELECTION);
  const [baseSize, setBaseSize] = useState(16);
  const [ratioKey, setRatioKey] = useState<RatioKey>("majorSecond");
  const [snapTo4px, setSnapTo4px] = useState(false);
  const [stepOverrides, setStepOverrides] =
    useState<StepOverrides>(DEFAULT_STEP_OVERRIDES);
  const [previewTab, setPreviewTab] = useState("stack");
  const [outputTab, setOutputTab] = useState("config");
  const [configAdded, setConfigAdded] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  useGoogleFont(fonts.body.family, fonts.body.weights);
  useGoogleFont(fonts.heading.family, fonts.heading.weights);
  useGoogleFont(fonts.mono.family, fonts.mono.weights);

  const fontFamilies = useMemo<FontFamilies>(
    () => ({
      body: buildFontFamilyCSS(fonts.body),
      heading: buildFontFamilyCSS(fonts.heading),
      mono: buildFontFamilyCSS(fonts.mono),
    }),
    [fonts]
  );

  const ratio = useMemo(
    () => RATIO_PRESETS.find((r) => r.key === ratioKey)?.value ?? 1.125,
    [ratioKey]
  );

  const computedScale = useMemo(
    () => computeScale(baseSize, ratio, snapTo4px, stepOverrides),
    [baseSize, ratio, snapTo4px, stepOverrides]
  );

  const themeSnippet = useMemo(
    () => generateConfig(computedScale, fonts),
    [computedScale, fonts]
  );

  const promptText = useMemo(
    () => generatePrompt(computedScale, fonts, configAdded),
    [computedScale, fonts, configAdded]
  );

  return (
    <div className="grid h-screen grid-rows-[1fr] grid-cols-[380px_1fr] overflow-hidden bg-[var(--surface-0)]">
      {/* Controls — left panel */}
      <div className="animate-fade-in-up row-start-1 col-start-1 overflow-y-auto border-r border-[var(--border)] bg-[var(--surface-1)]"
           style={{ animationDelay: "0ms" }}>
        <ControlsPanel
          fonts={fonts}
          onFontsChange={setFonts}
          fontFamilies={fontFamilies}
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
          fontFamilies={fontFamilies}
          previewTab={previewTab}
          onPreviewTabChange={setPreviewTab}
          onExportClick={() => setExportOpen(true)}
        />
      </div>

      {/* Export dialog */}
      <Dialog open={exportOpen} onOpenChange={setExportOpen}>
        <OutputPanel
          themeSnippet={themeSnippet}
          promptText={promptText}
          outputTab={outputTab}
          onOutputTabChange={setOutputTab}
          configAdded={configAdded}
          onConfigAddedChange={setConfigAdded}
        />
      </Dialog>
    </div>
  );
}
