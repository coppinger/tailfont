"use client";

import type { ComputedStep } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StackPreview } from "./stack-preview";
import { MockupPreview } from "./mockup-preview";
import { LandingPreview } from "./landing-preview";

interface PreviewPanelProps {
  computedScale: ComputedStep[];
  fontFamily: string;
  previewTab: string;
  onPreviewTabChange: (tab: string) => void;
}

export function PreviewPanel({
  computedScale,
  fontFamily,
  previewTab,
  onPreviewTabChange,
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
          <TabsList className="bg-[var(--surface-2)] h-8">
            <TabsTrigger value="stack" className="text-xs h-6 px-3">Stack</TabsTrigger>
            <TabsTrigger value="mockup" className="text-xs h-6 px-3">Mockup</TabsTrigger>
            <TabsTrigger value="landing" className="text-xs h-6 px-3">Landing</TabsTrigger>
          </TabsList>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <TabsContent value="stack" className="mt-0">
            <StackPreview computedScale={computedScale} fontFamily={fontFamily} />
          </TabsContent>
          <TabsContent value="mockup" className="mt-0">
            <MockupPreview computedScale={computedScale} fontFamily={fontFamily} />
          </TabsContent>
          <TabsContent value="landing" className="mt-0">
            <LandingPreview computedScale={computedScale} fontFamily={fontFamily} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
