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
      <div className="flex items-center gap-3 rounded-lg bg-[var(--surface-0)] px-3 py-2.5 border border-[var(--border)]">
        <Switch
          id="config-added"
          checked={configAdded}
          onCheckedChange={onConfigAddedChange}
        />
        <Label
          htmlFor="config-added"
          className="text-xs text-[var(--muted-foreground)] cursor-pointer"
        >
          Config already added to project
        </Label>
      </div>
      <pre className="rounded-lg bg-[var(--surface-0)] p-4 overflow-x-auto border border-[var(--border)]">
        <span className="text-[13px] font-mono text-[var(--foreground)]/80 whitespace-pre-wrap leading-relaxed">
          {promptText}
        </span>
      </pre>
    </div>
  );
}
