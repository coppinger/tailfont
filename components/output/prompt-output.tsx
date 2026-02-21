"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface PromptOutputProps {
  promptText: string;
  configAdded: boolean;
  onConfigAddedChange: (added: boolean) => void;
}

export function PromptOutput({
  promptText,
  configAdded,
  onConfigAddedChange,
}: PromptOutputProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch
          id="config-added"
          checked={configAdded}
          onCheckedChange={onConfigAddedChange}
        />
        <Label htmlFor="config-added" className="text-sm text-zinc-400">
          Config already added to project
        </Label>
      </div>
      <pre className="rounded-lg bg-zinc-950 p-4 overflow-x-auto">
        <span className="text-sm font-mono text-zinc-300 whitespace-pre">
          {promptText}
        </span>
      </pre>
    </div>
  );
}
