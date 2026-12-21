import {
  Archivo,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Public_Sans,
} from "next/font/google";

// DESIGN.md Typography. Archivo is loaded with its width axis so headings
// can sit at width 112.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

// Urdu faces are not preloaded: English pages only fetch them for the
// one-word language switch, and the browser does that lazily.
export const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["600"],
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
});

export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-naskh",
  display: "swap",
  preload: false,
});

export const fontVariables = [
  archivo.variable,
  publicSans.variable,
  nastaliq.variable,
  naskh.variable,
].join(" ");
