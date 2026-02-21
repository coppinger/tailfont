"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfigOutput } from "./config-output";
import { PromptOutput } from "./prompt-output";

interface OutputPanelProps {
  themeSnippet: string;
  promptText: string;
  outputTab: string;
  onOutputTabChange: (tab: string) => void;
  configAdded: boolean;
  onConfigAddedChange: (added: boolean) => void;
}

export function OutputPanel({
  themeSnippet,
  promptText,
  outputTab,
  onOutputTabChange,
  configAdded,
  onConfigAddedChange,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const text = outputTab === "config" ? themeSnippet : promptText;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [outputTab, themeSnippet, promptText]);

  return (
    <DialogContent className="sm:max-w-2xl bg-[var(--surface-1)] border-[var(--border)]">
      <Tabs value={outputTab} onValueChange={onOutputTabChange}>
        <DialogHeader>
          <div className="flex items-center justify-between pr-6">
            <div className="flex items-center gap-4">
              <DialogTitle className="text-[10px] font-mono uppercase tracking-[0.15em] text-[var(--muted-foreground)] font-normal">
                Export
              </DialogTitle>
              <TabsList className="bg-[var(--surface-2)] h-8">
                <TabsTrigger value="config" className="text-xs h-6 px-3">Theme</TabsTrigger>
                <TabsTrigger value="prompt" className="text-xs h-6 px-3">Prompt</TabsTrigger>
              </TabsList>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="gap-2 border-[var(--border)] bg-[var(--surface-0)] hover:bg-[var(--surface-2)] h-8 text-xs transition-all"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto min-w-0">
          <TabsContent value="config" className="mt-0">
            <ConfigOutput themeSnippet={themeSnippet} />
          </TabsContent>
          <TabsContent value="prompt" className="mt-0">
            <PromptOutput
              promptText={promptText}
              configAdded={configAdded}
              onConfigAddedChange={onConfigAddedChange}
            />
          </TabsContent>
        </div>
      </Tabs>
    </DialogContent>
  );
}
