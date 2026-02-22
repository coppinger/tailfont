"use client";

import { useState, useEffect } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GoogleFont, FontCategory } from "@/lib/types";
import { GOOGLE_FONTS, buildGoogleFontsPreviewUrl } from "@/lib/fonts";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface FontSelectorProps {
  selectedFont: GoogleFont;
  onFontChange: (font: GoogleFont) => void;
  label?: string;
  filterCategory?: FontCategory;
}

const sansFonts = GOOGLE_FONTS.filter((f) => f.category === "sans-serif");
const serifFonts = GOOGLE_FONTS.filter((f) => f.category === "serif");
const monoFonts = GOOGLE_FONTS.filter((f) => f.category === "mono");

export function FontSelector({ selectedFont, onFontChange, label, filterCategory }: FontSelectorProps) {
  const [open, setOpen] = useState(false);
  const [previewLoaded, setPreviewLoaded] = useState(false);

  useEffect(() => {
    if (!open || previewLoaded) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = buildGoogleFontsPreviewUrl(GOOGLE_FONTS.map((f) => f.family));
    link.onload = () => setPreviewLoaded(true);
    document.head.appendChild(link);
  }, [open, previewLoaded]);

  const renderGroup = (label: string, fonts: GoogleFont[]) => (
    <CommandGroup heading={label}>
      {fonts.map((font) => (
        <CommandItem
          key={font.family}
          value={font.family}
          onSelect={() => {
            onFontChange(font);
            setOpen(false);
          }}
          className="text-[var(--foreground)] data-[selected=true]:bg-[var(--surface-2)]"
        >
          <Check
            className={cn(
              "mr-2 h-3.5 w-3.5 text-[var(--amber)]",
              selectedFont.family === font.family ? "opacity-100" : "opacity-0"
            )}
          />
          <span className="truncate" style={{ fontFamily: font.family }}>
            {font.family}
          </span>
          <span className="ml-auto text-[10px] font-mono text-[var(--muted-foreground)]">
            {font.weights.length}w
          </span>
        </CommandItem>
      ))}
    </CommandGroup>
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-[var(--surface-0)] border-[var(--border)] hover:bg-[var(--surface-2)] text-[var(--foreground)] h-10"
        >
          <span className="flex items-center gap-2 truncate">
            {label && (
              <span className="shrink-0 text-[9px] font-mono uppercase tracking-[0.1em] text-[var(--amber-dim)] bg-[var(--amber)]/10 px-1.5 py-0.5 rounded">
                {label}
              </span>
            )}
            <span className="truncate" style={{ fontFamily: selectedFont.family }}>
              {selectedFont.family}
            </span>
          </span>
          <ChevronsUpDown className="ml-2 h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[340px] p-0 bg-[var(--surface-1)] border-[var(--border)]"
        align="start"
      >
        <Command className="bg-transparent">
          <CommandInput
            placeholder="Search fonts..."
            className="text-[var(--foreground)]"
          />
          <CommandList className="max-h-64">
            <CommandEmpty className="text-[var(--muted-foreground)]">
              No font found.
            </CommandEmpty>
            {(!filterCategory || filterCategory === "sans-serif") && renderGroup("Sans Serif", sansFonts)}
            {(!filterCategory || filterCategory === "serif") && renderGroup("Serif", serifFonts)}
            {(!filterCategory || filterCategory === "mono") && renderGroup("Mono", monoFonts)}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
