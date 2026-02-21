"use client";

import { useState, useEffect } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GoogleFont } from "@/lib/types";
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
import { Label } from "@/components/ui/label";

interface FontSelectorProps {
  selectedFont: GoogleFont;
  onFontChange: (font: GoogleFont) => void;
}

const sansFonts = GOOGLE_FONTS.filter((f) => f.category === "sans-serif");
const serifFonts = GOOGLE_FONTS.filter((f) => f.category === "serif");
const monoFonts = GOOGLE_FONTS.filter((f) => f.category === "mono");

export function FontSelector({ selectedFont, onFontChange }: FontSelectorProps) {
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

  return (
    <div className="flex flex-col gap-2">
      <Label className="text-zinc-300">Font Family</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-100"
          >
            <span style={{ fontFamily: selectedFont.family }}>
              {selectedFont.family}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[340px] p-0 bg-zinc-900 border-zinc-700" align="start">
          <Command className="bg-zinc-900">
            <CommandInput placeholder="Search fonts..." className="text-zinc-100" />
            <CommandList>
              <CommandEmpty>No font found.</CommandEmpty>
              <CommandGroup heading="Sans Serif">
                {sansFonts.map((font) => (
                  <CommandItem
                    key={font.family}
                    value={font.family}
                    onSelect={() => {
                      onFontChange(font);
                      setOpen(false);
                    }}
                    className="text-zinc-200"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedFont.family === font.family
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    <span style={{ fontFamily: font.family }}>{font.family}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Serif">
                {serifFonts.map((font) => (
                  <CommandItem
                    key={font.family}
                    value={font.family}
                    onSelect={() => {
                      onFontChange(font);
                      setOpen(false);
                    }}
                    className="text-zinc-200"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedFont.family === font.family
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    <span style={{ fontFamily: font.family }}>{font.family}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Mono">
                {monoFonts.map((font) => (
                  <CommandItem
                    key={font.family}
                    value={font.family}
                    onSelect={() => {
                      onFontChange(font);
                      setOpen(false);
                    }}
                    className="text-zinc-200"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedFont.family === font.family
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    <span style={{ fontFamily: font.family }}>{font.family}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
