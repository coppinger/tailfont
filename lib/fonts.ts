import type { GoogleFont, FontCategory, FontSelection } from "./types";

export const GOOGLE_FONTS: GoogleFont[] = [
  // Sans Serif
  { family: "Inter", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Roboto", category: "sans-serif", weights: [100, 300, 400, 500, 700, 900] },
  { family: "Open Sans", category: "sans-serif", weights: [300, 400, 500, 600, 700, 800] },
  { family: "Lato", category: "sans-serif", weights: [100, 300, 400, 700, 900] },
  { family: "Montserrat", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Poppins", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Nunito", category: "sans-serif", weights: [200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Raleway", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Work Sans", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "DM Sans", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Plus Jakarta Sans", category: "sans-serif", weights: [200, 300, 400, 500, 600, 700, 800] },
  { family: "Manrope", category: "sans-serif", weights: [200, 300, 400, 500, 600, 700, 800] },
  { family: "Space Grotesk", category: "sans-serif", weights: [300, 400, 500, 600, 700] },
  { family: "Outfit", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Figtree", category: "sans-serif", weights: [300, 400, 500, 600, 700, 800, 900] },
  { family: "Geist", category: "sans-serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },

  // Serif
  { family: "Playfair Display", category: "serif", weights: [400, 500, 600, 700, 800, 900] },
  { family: "Merriweather", category: "serif", weights: [300, 400, 700, 900] },
  { family: "Lora", category: "serif", weights: [400, 500, 600, 700] },
  { family: "PT Serif", category: "serif", weights: [400, 700] },
  { family: "Source Serif 4", category: "serif", weights: [200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Libre Baskerville", category: "serif", weights: [400, 700] },
  { family: "DM Serif Display", category: "serif", weights: [400] },
  { family: "Fraunces", category: "serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Crimson Pro", category: "serif", weights: [200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "Bitter", category: "serif", weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },

  // Mono
  { family: "JetBrains Mono", category: "mono", weights: [100, 200, 300, 400, 500, 600, 700, 800] },
  { family: "Fira Code", category: "mono", weights: [300, 400, 500, 600, 700] },
  { family: "Source Code Pro", category: "mono", weights: [200, 300, 400, 500, 600, 700, 800, 900] },
  { family: "IBM Plex Mono", category: "mono", weights: [100, 200, 300, 400, 500, 600, 700] },
  { family: "Space Mono", category: "mono", weights: [400, 700] },
];

const FALLBACKS: Record<FontCategory, string> = {
  "sans-serif": "ui-sans-serif, system-ui, sans-serif",
  serif: "ui-serif, Georgia, serif",
  mono: "ui-monospace, SFMono-Regular, monospace",
};

export function buildFontFamilyCSS(font: GoogleFont): string {
  return `"${font.family}", ${FALLBACKS[font.category]}`;
}

export const DEFAULT_FONT_SELECTION: FontSelection = {
  body: GOOGLE_FONTS.find((f) => f.family === "Inter")!,
  heading: GOOGLE_FONTS.find((f) => f.family === "Inter")!,
  mono: GOOGLE_FONTS.find((f) => f.family === "JetBrains Mono")!,
};

export function buildGoogleFontsUrl(family: string, weights: number[]): string {
  const encoded = family.replace(/ /g, "+");
  const wghts = weights.join(";");
  return `https://fonts.googleapis.com/css2?family=${encoded}:wght@${wghts}&display=swap`;
}

export function buildGoogleFontsPreviewUrl(families: string[]): string {
  const params = families
    .map((f) => `family=${f.replace(/ /g, "+")}`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${params}&text=AaBbCc&display=swap`;
}
