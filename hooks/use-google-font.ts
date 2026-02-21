"use client";

import { useEffect, useRef } from "react";
import { buildGoogleFontsUrl } from "@/lib/fonts";

const loadedFonts = new Set<string>();

export function useGoogleFont(family: string, weights: number[]) {
  const prevFamily = useRef<string>("");

  useEffect(() => {
    if (!family || family === prevFamily.current) return;
    prevFamily.current = family;

    if (loadedFonts.has(family)) return;
    loadedFonts.add(family);

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = buildGoogleFontsUrl(family, weights);
    document.head.appendChild(link);
    // No cleanup — prevents FOUC on re-select
  }, [family, weights]);
}
