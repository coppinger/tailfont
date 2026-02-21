"use client";

import type { RatioKey } from "@/lib/types";
import { RATIO_PRESETS } from "@/lib/constants";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface ScaleControlsProps {
  baseSize: number;
  onBaseSizeChange: (size: number) => void;
  ratioKey: RatioKey;
  onRatioKeyChange: (key: RatioKey) => void;
  snapTo4px: boolean;
  onSnapTo4pxChange: (snap: boolean) => void;
}

export function ScaleControls({
  baseSize,
  onBaseSizeChange,
  ratioKey,
  onRatioKeyChange,
  snapTo4px,
  onSnapTo4pxChange,
}: ScaleControlsProps) {
  const activeRatio = RATIO_PRESETS.find((r) => r.key === ratioKey);

  return (
    <div className="flex flex-col gap-5">
      {/* Base size */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-[var(--muted-foreground)]">Base Size</Label>
          <span className="text-xs font-mono text-[var(--amber)] tabular-nums">
            {baseSize}px
          </span>
        </div>
        <Slider
          value={[baseSize]}
          onValueChange={([v]) => onBaseSizeChange(v)}
          min={12}
          max={24}
          step={0.5}
          className="w-full"
        />
      </div>

      {/* Ratio */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-[var(--muted-foreground)]">Modular Ratio</Label>
          {activeRatio && (
            <span className="text-xs font-mono text-[var(--amber)] tabular-nums">
              {activeRatio.value}
            </span>
          )}
        </div>
        <Select value={ratioKey} onValueChange={(v) => onRatioKeyChange(v as RatioKey)}>
          <SelectTrigger className="bg-[var(--surface-0)] border-[var(--border)] text-[var(--foreground)] h-9 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[var(--surface-1)] border-[var(--border)]">
            {RATIO_PRESETS.map((r) => (
              <SelectItem
                key={r.key}
                value={r.key}
                className="text-[var(--foreground)] text-sm"
              >
                <span>{r.label}</span>
                <span className="ml-2 font-mono text-[var(--muted-foreground)]">
                  {r.value}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Snap */}
      <div className="flex items-center justify-between rounded-lg bg-[var(--surface-0)] px-3 py-2.5">
        <Label htmlFor="snap" className="text-xs text-[var(--muted-foreground)] cursor-pointer">
          Snap to 4px grid
        </Label>
        <Switch
          id="snap"
          checked={snapTo4px}
          onCheckedChange={onSnapTo4pxChange}
        />
      </div>
    </div>
  );
}
