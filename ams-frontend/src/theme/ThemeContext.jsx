import { createContext, useContext, useEffect, useState } from "react";

const THEME_KEY = "dm-theme";
const PALETTE_KEY = "ams-palette";

/** Selectable brand palettes. `swatch`/`accent` drive the picker preview only —
 *  the real values live on [data-palette] in styles/index.css. */
export const PALETTES = [
  {
    id: "navy",
    name: "Oxford Navy",
    hint: "Academic navy with antique gold",
    swatch: "#1e3a5f",
    accent: "#b8912e",
  },
  {
    id: "burgundy",
    name: "Heritage Burgundy",
    hint: "Ceremonial wine with gold",
    swatch: "#6b2737",
    accent: "#a8801f",
  },
  {
    id: "ivy",
    name: "Ivy Green",
    hint: "Collegiate green with brass",
    swatch: "#2d5540",
    accent: "#a8801f",
  },
  {
    id: "aubergine",
    name: "Doctoral Aubergine",
    hint: "Regalia purple with champagne",
    swatch: "#4a2d5e",
    accent: "#a3853f",
  },
  {
    id: "indigo",
    name: "Ink Indigo",
    hint: "Manuscript ink with brass",
    swatch: "#363c7d",
    accent: "#a8801f",
  },
  {
    id: "graphite",
    name: "Graphite & Vellum",
    hint: "Scholarly monochrome with bronze",
    swatch: "#3d4248",
    accent: "#9c6b3f",
  },
  {
    id: "sandstone",
    name: "Sandstone & Verdigris",
    hint: "Campus stone with aged copper",
    swatch: "#7a4e30",
    accent: "#2f7a68",
  },
  {
    id: "studio",
    name: "Studio Frost",
    hint: "Frosted glass on a bokeh wash",
    swatch: "#4d4a8f",
    accent: "#3fd5c7",
  },
  {
    id: "teal",
    name: "DataMart Teal",
    hint: "Matches the Enterprise Suite",
    swatch: "#2f6f6a",
    accent: "#a8801f",
  },
];

const PALETTE_IDS = PALETTES.map((p) => p.id);
const DEFAULT_PALETTE = "navy";

const ThemeContext = createContext(null);

function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  // First visit: respect the OS preference.
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function initialPalette() {
  const saved = localStorage.getItem(PALETTE_KEY);
  return PALETTE_IDS.includes(saved) ? saved : DEFAULT_PALETTE;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  const [palette, setPalette] = useState(initialPalette);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette);
    localStorage.setItem(PALETTE_KEY, palette);
  }, [palette]);

  // Follow the OS only while the user has expressed no preference of their own.
  useEffect(() => {
    if (localStorage.getItem(THEME_KEY)) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setTheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, toggle, palette, setPalette, palettes: PALETTES }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
