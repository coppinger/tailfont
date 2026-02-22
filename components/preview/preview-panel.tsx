"use client";

import type { ComputedStep, FontFamilies } from "@/lib/types";
import { Code } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { StackPreview } from "./stack-preview";
import { MockupPreview } from "./mockup-preview";
import { LandingPreview } from "./landing-preview";

interface PreviewPanelProps {
  computedScale: ComputedStep[];
  fontFamilies: FontFamilies;
  previewTab: string;
  onPreviewTabChange: (tab: string) => void;
  onExportClick: () => void;
}

export function PreviewPanel({
  computedScale,
  fontFamilies,
  previewTab,
  onPreviewTabChange,
  onExportClick,
}: PreviewPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <Tabs
        value={previewTab}
        onValueChange={onPreviewTabChange}
        className="flex h-full flex-col"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-1)]/80 backdrop-blur-sm px-6 py-2.5 sticky top-0 z-10">
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
            Preview
          </span>
          <div className="flex items-center gap-2">
            <TabsList className="bg-[var(--surface-2)] h-8">
              <TabsTrigger value="stack" className="text-xs h-6 px-3">Stack</TabsTrigger>
              <TabsTrigger value="mockup" className="text-xs h-6 px-3">Mockup</TabsTrigger>
              <TabsTrigger value="landing" className="text-xs h-6 px-3">Landing</TabsTrigger>
            </TabsList>
            <Button
              variant="outline"
              size="sm"
              onClick={onExportClick}
              className="gap-1.5 border-[var(--border)] bg-[var(--surface-0)] hover:bg-[var(--surface-2)] hover:text-amber-400 h-8 text-xs transition-all"
            >
              <Code className="h-3.5 w-3.5" />
              Export
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full">
          <TabsContent value="stack" className="mt-0">
            <StackPreview computedScale={computedScale} fontFamilies={fontFamilies} />
          </TabsContent>
          <TabsContent value="mockup" className="mt-0">
            <MockupPreview computedScale={computedScale} fontFamilies={fontFamilies} />
          </TabsContent>
          <TabsContent value="landing" className="mt-0">
            <LandingPreview computedScale={computedScale} fontFamilies={fontFamilies} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
