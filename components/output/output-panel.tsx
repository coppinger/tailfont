"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ConfigOutput } from "./config-output";
import { PromptOutput } from "./prompt-output";

interface OutputPanelProps {
  configSnippet: string;
  promptText: string;
  outputTab: string;
  onOutputTabChange: (tab: string) => void;
  configAdded: boolean;
  onConfigAddedChange: (added: boolean) => void;
}

export function OutputPanel({
  configSnippet,
  promptText,
  outputTab,
  onOutputTabChange,
  configAdded,
  onConfigAddedChange,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const text = outputTab === "config" ? configSnippet : promptText;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [outputTab, configSnippet, promptText]);

  return (
    <div className="bg-zinc-900">
      <Tabs value={outputTab} onValueChange={onOutputTabChange}>
        <div className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
          <TabsList className="bg-zinc-800/50">
            <TabsTrigger value="config">Config</TabsTrigger>
            <TabsTrigger value="prompt">Prompt</TabsTrigger>
          </TabsList>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="gap-2 border-zinc-700 bg-zinc-800 hover:bg-zinc-700"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-green-400" />
                <span className="text-green-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy
              </>
            )}
          </Button>
        </div>
        <div className="max-h-80 overflow-y-auto p-6">
          <TabsContent value="config" className="mt-0">
            <ConfigOutput configSnippet={configSnippet} />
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
    </div>
  );
}
