// "Chart" look for Astro 24x7: one big living kundali stays on screen for the whole reel.
// Soft light backgrounds only (Akshay, 28 Dec 2026: no black background, not too bright, not plain either).
// Three of them, so the profile grid doesn't look like one reel repeated; orange + white + a little black on top.
export type ThemeName = "peach" | "cream" | "haldi";
export type ChartTheme = {
  bg: string; ring: string; text: string; soft: string; accentBg: string; accentFg: string;
  paper: string; ink: string; lit: string; out: string; card: string; shadow: string; subBg: string; subText: string; subHot: string;
};
const INK = "#1A120C";
const ORANGE = "#E8590C";
const base = {
  text: INK, accentBg: ORANGE, accentFg: "#FFFFFF", paper: "#FFFFFF", ink: INK, lit: ORANGE, out: "#D8CDBF", card: "#FFFFFF", shadow: INK,
  subBg: INK, subText: "#FFFFFF", subHot: "#FFB26B",
};
export const THEMES: Record<ThemeName, ChartTheme> = {
  peach: { ...base, bg: "linear-gradient(168deg, #FFF0E3 0%, #FFDCC1 55%, #FFCBA4 100%)", ring: "rgba(217,72,15,0.17)", soft: "#8F431B" },
  cream: { ...base, bg: "radial-gradient(ellipse at 50% 32%, #FFFDF9 0%, #FFF5E8 58%, #FBE6CC 100%)", ring: "rgba(217,72,15,0.13)", soft: "#8A4B22" },
  haldi: { ...base, bg: "linear-gradient(168deg, #FFFAE6 0%, #FFF0C4 55%, #FFE39F 100%)", ring: "rgba(196,110,0,0.18)", soft: "#7F4E10" },
};
export const FONT = { title: '"Baloo 2", "Mukta", sans-serif', body: '"Mukta", sans-serif', display: '"Rozha One", "Baloo 2", serif' };

// chart placement per layout: centre x, centre y, size
export const LAYOUT: Record<string, [number, number, number]> = {
  hero: [540, 952, 790],
  tall: [540, 925, 780],
  split: [540, 790, 590],
  mini: [540, 555, 330],
  cta: [540, 585, 290],
};
