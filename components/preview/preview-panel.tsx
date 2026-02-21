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
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-3">
          <h2 className="text-sm font-medium text-zinc-400">Preview</h2>
          <TabsList className="bg-zinc-800/50">
            <TabsTrigger value="stack">Stack</TabsTrigger>
            <TabsTrigger value="mockup">Mockup</TabsTrigger>
            <TabsTrigger value="landing">Landing</TabsTrigger>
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
