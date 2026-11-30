#!/usr/bin/env node
/** Renders the social card (public/og.png, 1200 × 630) from the site's own fonts and tokens. */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const font = (file) => readFileSync(path.join(root, file));

const ink = "#111827", ink2 = "#4b5563", ink3 = "#6b7280", hairline = "#e5e7eb", accent = "#c2410c";

const h = (type, style, ...children) => ({ type, props: { style, children: children.length === 1 ? children[0] : children } });
const arrow = {
  type: "svg",
  props: {
    width: 44, height: 26, viewBox: "0 0 20 12", style: { margin: "0 14px" },
    children: { type: "path", props: { d: "M1 6h17M13 1l5 5-5 5", fill: "none", stroke: ink3, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } },
  },
};

const metric = (value, label, from) =>
  h("div", { display: "flex", flexDirection: "column", flex: 1, padding: "28px 32px", borderLeft: `1px solid ${hairline}` },
    h("div", { display: "flex", alignItems: "center", fontFamily: "JetBrains Mono", fontSize: 40, letterSpacing: "-0.03em", color: ink },
      ...(from ? [h("span", { color: ink3 }, from), arrow] : []),
      h("span", {}, value)),
    h("div", { marginTop: 10, fontSize: 20, color: ink2 }, label));

const card = h("div", { display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#fafafa", fontFamily: "Geist", color: ink },
  h("div", { display: "flex", flexDirection: "column", flex: 1, padding: "64px 72px 0" },
    h("div", { display: "flex", fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: "0.04em", color: ink3 }, "SRI SAI HEMANTH BOLLEPALLI / MEDICAL IMAGE ANALYSIS"),
    h("div", { display: "flex", flexDirection: "column", marginTop: 36, fontSize: 104, fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.04em" },
      h("span", {}, "Medical AI, tested"),
      h("span", { color: accent }, "where it fails."))),
  h("div", { display: "flex", borderTop: `1px solid ${hairline}`, background: "#ffffff" },
    metric("0.586", "Cavity instance F1, BraTS 2026", "0.238"),
    metric("0.880", "Macro AUC, RSNA 2026 knee MRI"),
    metric("0.912", "External AUROC, B3DB")));

const response = new ImageResponse(card, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Geist", data: font("node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf"), weight: 400, style: "normal" },
    { name: "Geist", data: font("node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf"), weight: 600, style: "normal" },
    { name: "JetBrains Mono", data: font("media-src/fonts/JetBrainsMono-Medium.woff"), weight: 500, style: "normal" },
  ],
});

const out = path.join(root, "public/og.png");
writeFileSync(out, Buffer.from(await response.arrayBuffer()));
console.log(`social card: ${path.relative(root, out)}`);
