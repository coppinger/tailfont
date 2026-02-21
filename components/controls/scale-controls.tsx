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
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label className="text-zinc-300">Base Size</Label>
          <span className="text-sm font-mono text-orange-500">{baseSize}px</span>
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

      <div className="flex flex-col gap-2">
        <Label className="text-zinc-300">Modular Ratio</Label>
        <Select value={ratioKey} onValueChange={(v) => onRatioKeyChange(v as RatioKey)}>
          <SelectTrigger className="bg-zinc-800 border-zinc-700 text-zinc-100">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-700">
            {RATIO_PRESETS.map((r) => (
              <SelectItem key={r.key} value={r.key} className="text-zinc-200">
                {r.label} ({r.value})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="snap" className="text-zinc-300">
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
