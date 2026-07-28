/* WCAG contrast audit over the real token values parsed from index.css. */
import fs from "fs";

const css = fs.readFileSync(
  new URL("../src/styles/index.css", import.meta.url),
  "utf8"
);

/* ---------- colour maths ---------- */
const hex = (h) => {
  h = h.trim().replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const lin = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const lum = (rgb) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const ratio = (a, b) => {
  const [x, y] = [lum(hex(a)), lum(hex(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
// Composite a colour at `alpha` over an opaque backdrop (what color-mix does).
const over = (fg, bg, alpha) => {
  const f = hex(fg), b = hex(bg);
  const r = f.map((v, i) => Math.round(v * alpha + b[i] * (1 - alpha)));
  return "#" + r.map((v) => v.toString(16).padStart(2, "0")).join("");
};

/* ---------- parse blocks ---------- */
function block(selector) {
  const i = css.indexOf(selector + " {");
  if (i === -1) throw new Error("block not found: " + selector);
  const body = css.slice(i, css.indexOf("}", i));
  const vars = {};
  // Capture hex AND rgba() — frosted themes declare translucent surfaces.
  for (const m of body.matchAll(
    /(--[\w-]+):\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))\s*;/g
  )) {
    vars[m[1]] = m[2];
  }
  return vars;
}

/**
 * Resolve a token to an opaque hex.
 * A translucent surface has no fixed colour until it is composited over what
 * is behind it, so flatten rgba() over the theme's declared worst-case
 * backdrop before measuring. Without this, a frosted theme is unmeasurable —
 * which is exactly how the reference image ends up at 2.39:1 unnoticed.
 */
const flatten = (value, backdrop) => {
  if (!value) return value;
  if (value.startsWith("#")) return value;
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return value;
  const parts = m[1].split(",").map((s) => parseFloat(s.trim()));
  const [r, g, b] = parts;
  const a = parts.length > 3 ? parts[3] : 1;
  const bd = hex(backdrop);
  const out = [r, g, b].map((v, i) => Math.round(v * a + bd[i] * (1 - a)));
  return "#" + out.map((v) => v.toString(16).padStart(2, "0")).join("");
};

const THEMES = ["light", "dark"];
// Discover palettes from the stylesheet so a new one can never skip the audit.
const PALETTES = [
  ...new Set([...css.matchAll(/\[data-palette="([\w-]+)"\]/g)].map((m) => m[1])),
];

/* ---------- the palette list lives in 3 files; make them agree ---------- */
const ctx = fs.readFileSync(new URL("../src/theme/ThemeContext.jsx", import.meta.url), "utf8");
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");

const ctxIds = [...ctx.matchAll(/^\s*id:\s*"([\w-]+)",/gm)].map((m) => m[1]);
const htmlIds = [
  ...(html.match(/var known = \[([\s\S]*?)\];/)?.[1] ?? "").matchAll(/"([\w-]+)"/g),
].map((m) => m[1]);

const sameSet = (a, b) =>
  a.length === b.length && [...a].sort().join() === [...b].sort().join();

const driftErrors = [];
if (!sameSet(PALETTES, ctxIds)) {
  driftErrors.push(`CSS [${PALETTES}] != ThemeContext PALETTES [${ctxIds}]`);
}
if (!sameSet(PALETTES, htmlIds)) {
  driftErrors.push(`CSS [${PALETTES}] != index.html allowlist [${htmlIds}]`);
}
const TONES = ["teal", "green", "blue", "violet", "amber", "rose", "gold"];
const ACCENTS = [
  "profiles", "database", "directory", "events", "membership", "communication",
  "jobs", "mentorship", "donations", "news", "stories", "forum",
  "gallery", "surveys", "finance", "analytics",
];

// Read --on-brand from :root rather than assuming its value.
const ON_BRAND = block(":root")["--on-brand"];

const rows = [];
const push = (palette, theme, what, fg, bg, need) => {
  const r = ratio(fg, bg);
  rows.push({ palette, theme, what, fg, bg, ratio: +r.toFixed(2), need, pass: r >= need });
};

for (const theme of THEMES) {
  const t = block(`[data-theme="${theme}"]`);
  for (const palette of PALETTES) {
    const p = block(`[data-palette="${palette}"][data-theme="${theme}"]`);
    // Frosted themes declare the darkest point of their wash; the rest fall
    // back to --bg (their wash never goes darker than the page background).
    const backdrop = p["--audit-backdrop"]?.startsWith("#")
      ? p["--audit-backdrop"]
      : p["--bg"];
    const S = flatten(p["--surface"], backdrop);
    const S2 = flatten(p["--surface-2"], backdrop);
    const BG = p["--bg"];

    // Body / muted / faint text on every surface they sit on.
    push(palette, theme, "text on surface", p["--text"], S, 4.5);
    push(palette, theme, "text on bg", p["--text"], BG, 4.5);
    push(palette, theme, "text-muted on surface", p["--text-muted"], S, 4.5);
    push(palette, theme, "text-muted on surface-2", p["--text-muted"], S2, 4.5);
    // text-faint is used for 11-12px labels/timestamps -> still normal text.
    push(palette, theme, "text-faint on surface", p["--text-faint"], S, 4.5);

    // Primary button: contrast text on the primary fill.
    push(palette, theme, "primary-contrast on primary", p["--primary-contrast"], p["--primary"], 4.5);
    // Primary used as text/icon (panel-head icons, links, active check).
    push(palette, theme, "primary on surface", p["--primary"], S, 4.5);
    // Focus ring must be visible against the field it outlines.
    push(palette, theme, "primary ring on surface-2", p["--primary"], S2, 3);

    // Sidebar / login panel: on-brand text over the brand gradient. The
    // gradient runs brand -> brand-strong, so check BOTH ends.
    push(palette, theme, "on-brand on brand", ON_BRAND, p["--brand"], 4.5);
    push(palette, theme, "on-brand on brand-strong", ON_BRAND, p["--brand-strong"], 4.5);

    // Status pills: tone text on a 14% tint of itself over surface (11.5px bold
    // = normal text under WCAG, so 4.5 applies).
    for (const tone of TONES) {
      const tc = t[`--tone-${tone}`];
      push(palette, theme, `pill tone-${tone}`, tc, over(tc, S, 0.14), 4.5);
    }

    // Module accents: tile icons + count text on a 14% tint over surface.
    for (const a of ACCENTS) {
      const ac = t[`--acc-${a}`];
      push(palette, theme, `accent ${a} on tile`, ac, over(ac, S, 0.14), 3);
      // tile-count text sits on the plain surface at 12px/700.
      push(palette, theme, `accent ${a} count text`, ac, S, 4.5);
    }
  }
}

const fails = rows.filter((r) => !r.pass);
console.log(
  `checked ${rows.length} pairs across ${PALETTES.length} palettes x ${THEMES.length} themes`
);
console.log(`palettes: ${PALETTES.join(", ")}`);
console.log(`PASS ${rows.length - fails.length}   FAIL ${fails.length}\n`);

if (fails.length) {
  console.log("FAILURES (need : actual)");
  for (const f of fails) {
    console.log(
      `  ${f.palette.padEnd(9)} ${f.theme.padEnd(5)} ${f.what.padEnd(28)} ${f.fg} on ${f.bg}  ${f.need} : ${f.ratio}`
    );
  }
}

// Worst passing margins, to see what's close to the line.
const close = rows.filter((r) => r.pass).sort((a, b) => a.ratio / a.need - b.ratio / b.need).slice(0, 8);
console.log("\nTIGHTEST PASSES");
for (const c of close) {
  console.log(`  ${c.palette.padEnd(10)} ${c.theme.padEnd(5)} ${c.what.padEnd(28)} ${c.need} : ${c.ratio}`);
}

if (driftErrors.length) {
  console.log("\nPALETTE LIST DRIFT");
  driftErrors.forEach((e) => console.log("  " + e));
}

// Non-zero exit so CI catches both contrast regressions and list drift.
process.exit(fails.length || driftErrors.length ? 1 : 0);
