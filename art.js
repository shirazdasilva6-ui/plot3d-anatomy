// Small medical drawings (SVG) and the story panels built from them.
// Every drawing fills a 100 × 100 box and is picked by "name" or "name:state".

const p = (d, fill, o = "") => `<path d="${d}" fill="${fill}" ${o}/>`;
const l = (d, stroke, w = 3, o = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const c = (x, y, r, fill, o = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${o}/>`;
const r = (x, y, w, h, rx, fill, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${o}/>`;
const beat = `<animateTransform attributeName="transform" type="scale" values="1;1.06;1" dur="1.1s" repeatCount="indefinite" additive="sum"/>`;
const no = l("M22 22 L78 78", "#ff5c73", 7) + `<circle cx="50" cy="50" r="40" fill="none" stroke="#ff5c73" stroke-width="6"/>`;
const crack = (x, y) => l(`M${x} ${y} l6 8 l-7 6 l8 9`, "#ffe3a3", 3);

const trace = {
  sinus: "M6 56 h14 q4 -8 8 0 h5 l3 5 l5 -34 l5 40 l3 -11 h6 q6 -14 13 0 h26",
  st: "M6 60 h14 q4 -7 8 0 h5 l3 5 l5 -36 l5 14 q10 -16 20 0 q4 14 12 17 h16",
  hyperk: "M6 60 h20 l5 6 l9 -26 l10 30 l6 -10 l9 -38 l9 38 h20",
  af: "M6 56 q3 -4 6 0 t6 0 l4 -28 l4 34 l3 -6 q3 -4 6 0 t6 0 t6 0 l4 -28 l4 34 l3 -6 q3 -4 6 0 l4 -28 l4 34 l3 -6 q4 -4 8 0",
};

const ART = {
  heart: (s) => `<g transform="translate(50 52)"><g>${beat}
    ${l("M-6 -24 C-8 -44 14 -46 12 -26", "#e0665f", 10)}${l("M-20 -20 V-40", "#6b8fd6", 9)}
    ${p("M-2 -24 C-30 -34 -42 -8 -28 12 C-18 28 0 36 10 40 C30 26 40 0 28 -16 C20 -28 6 -26 -2 -24Z", s === "hurt" ? "#a3455a" : "#d9534f")}
    ${s === "hurt" ? p("M-22 14 C-10 8 14 12 22 20 C18 30 14 36 10 40 C0 36 -14 30 -22 14Z", "#4d3550") : ""}
    ${l("M4 -22 C0 -6 -8 4 -16 14 M4 -22 C10 -6 12 8 10 28", "#ffd0c2", 2.6)}</g></g>`,
  lung: (s) => { const f = s === "hurt" ? "#8b6f8f" : "#e79a9a"; return l("M50 10 V36 M50 36 L36 50 M50 36 L64 50", "#f1e3d3", 6) +
    p("M42 30 C22 22 10 52 12 80 C14 92 34 88 42 78Z", f) + p("M58 30 C78 22 90 52 88 80 C86 92 66 88 58 78Z", f) + l("M36 50 l-10 10 M36 50 l-4 18 M64 50 l10 10 M64 50 l4 18", "#fbe9dd", 2.6) +
    (s === "hurt" ? p("M14 70 C22 62 34 66 42 64 V78 C34 88 14 92 14 80Z", "#d8c067", 'opacity=".85"') : ""); },
  liver: (s) => p("M8 40 C14 18 50 20 92 30 C92 44 76 48 62 56 C54 78 20 82 10 64Z", s === "hurt" ? "#b08a35" : "#a5493c") + l("M54 24 C52 36 54 46 60 56", s === "hurt" ? "#7c5f22" : "#7a3028", 2.5) + p("M44 64 C50 62 56 70 52 80 C46 84 40 74 44 64Z", "#6fa05a") + (s === "hurt" ? crack(28, 36) + c(24, 60, 4, "#6d5420") + c(38, 48, 3, "#6d5420") : ""),
  kidney: (s) => { const f = s === "hurt" ? "#6e4654" : "#b4534b"; return p("M36 16 C6 18 6 80 36 84 C50 84 46 66 38 56 C34 50 34 46 40 40 C48 30 48 16 36 16Z", f) + p("M64 16 C94 18 94 80 64 84 C50 84 54 66 62 56 C66 50 66 46 60 40 C52 30 52 16 64 16Z", f) + l("M38 50 C48 54 48 70 47 92 M62 50 C52 54 52 70 53 92", "#f0d592", 4) + (s === "hurt" ? crack(20, 36) + crack(76, 36) : ""); },
  brain: (s) => p("M18 56 C4 40 18 18 36 20 C46 8 70 10 76 22 C94 26 96 52 82 60 C80 72 62 74 56 68 C40 78 20 72 18 56Z", s === "hurt" ? "#a9788d" : "#eba9a5") + p("M54 66 C60 72 60 84 58 92 L48 92 C50 84 48 76 46 70Z", "#e3c4ae") + l("M24 46 q8 -10 16 0 t14 -4 M36 26 q4 10 14 6 t16 0 M60 48 q8 8 18 0 M32 60 q8 -6 16 2", s === "hurt" ? "#6d4759" : "#b96c70", 3) + (s === "hurt" ? p("M56 24 C74 20 88 36 80 50 C70 56 54 46 56 24Z", "#4b3446", 'opacity=".75"') : ""),
  stomach: (s) => l("M46 8 V26", "#eab3a0", 11) + p("M40 22 C52 24 56 30 62 22 C84 14 92 44 78 64 C66 82 40 84 26 74 L18 82 L12 70 C22 60 40 66 44 52 C46 40 38 34 40 22Z", "#e39a86") + l("M60 34 C70 40 68 56 56 66 M72 34 C78 46 74 56 66 66", "#c06f61", 2.5) + (s === "hurt" ? c(32, 70, 8, "#7d1f2b") + l("M32 78 v6 M26 78 v4 M38 78 v10", "#d6303f", 3.5) : s === "ok" ? r(28, 63, 4, 14, 2, "#d7e3ee") + r(34, 63, 4, 14, 2, "#d7e3ee") : ""),
  artery: (s) => {
    const cell = (x, y, d = 1.6) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.6" fill="#ff8d86"><animate attributeName="cx" values="${x - 4};${x + 4};${x - 4}" dur="${d}s" repeatCount="indefinite"/></ellipse>`;
    const gap = { narrow: 9, wide: 30, leak: 24 }[s] || 20, t = 50 - gap, b = 50 + gap;
    let g = r(4, t - 9, 92, gap * 2 + 18, 10, "#b9483f") + r(4, t, 92, gap * 2, 6, "#5e1720");
    g += s === "clot" ? cell(14, 44) + cell(24, 56) + cell(16, 62) : s === "narrow" ? cell(18, 50) + cell(50, 50) + cell(82, 50) : cell(16, 42, 0.9) + cell(38, 58, 0.9) + cell(58, 44, 0.9) + cell(82, 56, 0.9);
    if (s === "clot") g += p("M40 30 C52 26 70 32 74 46 C78 62 64 72 50 70 C36 68 32 40 40 30Z", "#3a0f18") + l("M44 40 l18 16 M60 36 l-14 24 M50 34 l14 30", "#8c3a45", 2);
    if (s === "stent") g += l("M30 31 l10 38 l10 -38 l10 38 l10 -38 M30 69 l10 -38 l10 38 l10 -38 l10 38", "#dfe9f3", 2.4);
    if (s === "leak") g += r(44, 73, 14, 11, 0, "#5e1720") + `<g>${c(50, 84, 4, "#ff5c5c")}${c(58, 90, 3, "#ff5c5c")}<animateTransform attributeName="transform" type="translate" values="0 -6;0 6" dur="1s" repeatCount="indefinite"/></g>`;
    return g;
  },
  airway: (s) => { const t = s === "narrow"; return c(50, 50, 40, "#d58d88") + c(50, 50, 33, t ? "#c55f66" : "#e8b3ab") + (t ? p("M50 40 C56 42 62 46 58 52 C60 60 50 62 46 58 C38 58 40 46 50 40Z", "#20131a") + c(56, 50, 4, "#d8cf8a") : c(50, 50, 24, "#20131a")) + l("M20 30 C12 44 12 58 20 72 M80 30 C88 44 88 58 80 72", "#8e3d45", t ? 6 : 3); },
  skin: (s) => r(8, 34, 84, 54, 10, "#e2ab8d") + r(8, 62, 84, 26, 10, "#f0cf82") + l("M26 34 C24 22 30 14 34 8 M66 34 C64 22 70 16 74 10", "#4a3228", 2.5) + (s === "hives" ? p("M16 36 q10 -14 22 0Z M44 36 q12 -18 26 0Z M74 36 q6 -10 14 0Z", "#e0454f") : ""),
  bag: (s) => { const f = { blood: "#c62f3a", plasma: "#e9c65a", urine: "#e3b93f" }[s] || "#8fc9ea"; return l("M50 4 V14", "#aebccb", 4) + r(28, 14, 44, 58, 9, "#eef5fb", 'opacity=".35"') + r(31, s === "urine" ? 46 : 28, 38, s === "urine" ? 23 : 41, 7, f) + r(38, 36, 24, 12, 2, "#fff", 'opacity=".75"') + l("M50 72 V96", f, 3) + `<circle cx="50" cy="78" r="3.4" fill="${f}"><animate attributeName="cy" values="76;96" dur="0.9s" repeatCount="indefinite"/></circle>`; },
  syringe: () => `<g transform="rotate(-45 50 50)">${r(22, 40, 46, 20, 4, "#dfeaf3")}${r(24, 43, 26, 14, 3, "#5fc9d8")}${r(8, 47, 16, 6, 1, "#b8c6d4")}${r(4, 38, 5, 24, 2, "#b8c6d4")}${r(68, 45, 7, 10, 2, "#8fa1b3")}${l("M75 50 H97", "#cfd9e3", 2.5)}${l("M34 40 v5 M42 40 v5 M50 40 v5 M58 40 v5", "#5f7387", 2)}</g>`,
  pill: (s) => `<g transform="rotate(-35 50 50)">${r(14, 36, 72, 28, 14, "#f4f1ea")}${p("M50 36 H72 A14 14 0 0 1 72 64 H50Z", "#ef6f6c")}${r(24, 41, 40, 5, 2.5, "#fff", 'opacity=".7"')}</g>` + (s === "no" ? no : ""),
  cup: (s) => p("M28 22 H72 L66 86 H34Z", "#e8f3fb", 'opacity=".45"') + p("M31 46 H69 L66 86 H34Z", "#57b4e6") + l("M58 40 L70 8", "#ff9d6c", 4) + (s === "no" ? no : ""),
  mask: () => c(50, 48, 34, "#e4b598") + l("M16 46 H84", "#78c4b8", 3) + p("M34 44 C40 36 60 36 66 44 L62 70 C56 78 44 78 38 70Z", "#bfe9f2", 'opacity=".88" stroke="#5fb7c9" stroke-width="2.5"') + c(38, 36, 3, "#3a2b27") + c(62, 36, 3, "#3a2b27") + l("M50 76 V96", "#8fd6e4", 6),
  vial: () => `<g transform="rotate(12 50 50)">${r(36, 10, 28, 12, 3, "#8a6bd1")}${r(39, 20, 22, 68, 11, "#eaf2f9", 'opacity=".5"')}${p("M39 46 H61 V77 A11 11 0 0 1 39 77Z", "#b3202e")}${r(42, 28, 16, 12, 1, "#fff", 'opacity=".85"')}</g>`,
  ecg: (s) => r(4, 12, 92, 76, 6, "#fff1ee") + l("M4 31 H96 M4 50 H96 M4 69 H96 M27 12 V88 M50 12 V88 M73 12 V88", "#f3b9b4", 1) + `<path d="${trace[s] || trace.sinus}" fill="none" stroke="#22303c" stroke-width="3" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"><animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;.6;1" dur="3s" repeatCount="indefinite"/></path>`,
  scan: () => r(6, 10, 88, 80, 6, "#0c141b", 'stroke="#54687a" stroke-width="3"') + l("M50 16 V84", "#b8c9d6", 6) + l("M46 28 C20 26 18 40 20 50 M46 42 C22 42 18 54 20 64 M46 56 C24 56 20 68 22 78 M54 28 C80 26 82 40 80 50 M54 42 C78 42 82 54 80 64 M54 56 C76 56 80 68 78 78", "#8ea3b3", 3.5) + `<rect x="8" y="12" width="84" height="5" fill="#7fe0ff" opacity=".65"><animate attributeName="y" values="12;82;12" dur="3s" repeatCount="indefinite"/></rect>`,
  steth: () => l("M26 10 V34 C26 58 58 58 58 34 V10", "#c9d6e2", 5) + l("M42 52 V66 C42 92 78 92 78 66", "#4f7fa6", 5) + c(78, 58, 12, "#dbe6ef") + c(78, 58, 7, "#8ea5b8") + c(26, 10, 4, "#333f4b") + c(58, 10, 4, "#333f4b"),
  scope: () => l("M12 18 C40 4 60 20 50 40 C42 56 60 64 70 58", "#2f3b48", 9) + p("M68 48 L96 38 V80 L70 66Z", "#ffe9a8", 'opacity=".55"') + c(71, 58, 6, "#eaf6ff") + c(88, 60, 8, "#b5303a") + r(4, 12, 14, 20, 3, "#62768a"),
  bug: () => `<g><animateTransform attributeName="transform" type="rotate" values="-5 50 50;5 50 50;-5 50 50" dur="2s" repeatCount="indefinite"/>${l("M50 8 V22 M50 78 V92 M8 50 H22 M78 50 H92 M20 20 L31 31 M69 69 L80 80 M80 20 L69 31 M31 69 L20 80", "#7fae4c", 5)}${c(50, 50, 27, "#95c45c")}${c(41, 44, 6, "#6f9a40")}${c(58, 54, 8, "#6f9a40")}${c(46, 62, 4, "#6f9a40")}</g>`,
  cell: (s) => s === "red" ? [[34, 36], [64, 30], [48, 64], [76, 66]].map(([x, y]) => c(x, y, 16, "#d8423f") + c(x, y, 7, "#b02f30") + c(x + 10, y - 10, 4, "#bfe9ff")).join("")
    : s === "thin" ? r(6, 14, 88, 72, 12, "#7fb7d8", 'opacity=".5"') + c(30, 40, 10, "#d8423f") + c(68, 62, 10, "#d8423f")
    : s === "platelet" ? [[28, 34], [62, 28], [40, 66], [74, 62]].map(([x, y]) => p(`M${x - 13} ${y} l7 -8 l10 -3 l7 9 l-3 11 l-13 4Z`, "#e7c9f0") + c(x, y, 3, "#9a6cab")).join("")
    : c(50, 50, 40, "#f2cdb4", 'stroke="#c98b6c" stroke-width="4"') + c(58, 56, 13, "#a56c9b") + [[14, 22], [8, 48], [20, 74]].map(([x, y], i) => `<g>${c(x, y, 9, s === "sugar" ? "#fff" : "#ffb74d")}<text x="${x}" y="${y + 4}" font-size="10" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#3b2b20">${s === "sugar" ? "G" : "K"}</text><animateTransform attributeName="transform" type="translate" values="0 0;26 ${4 - i * 4}" dur="1.8s" repeatCount="indefinite"/></g>`).join(""),
  sugar: () => [[16, 42], [52, 42], [34, 10]].map(([x, y]) => p(`M${x} ${y + 10} l17 -9 l17 9 l-17 9Z`, "#fff") + p(`M${x} ${y + 10} l17 9 v20 l-17 -9Z`, "#d4dde6") + p(`M${x + 34} ${y + 10} l-17 9 v20 l17 -9Z`, "#b4c1cd")).join(""),
  gauge: (s) => { const a = { low: -62, up: 62 }[s] || 0, f = { low: "#ff7a8a", up: "#ffb74d" }[s] || "#5fd6a6"; return l("M14 68 A38 38 0 0 1 86 68", "#33475a", 12) + l({ low: "M14 68 A38 38 0 0 1 25 41", up: "M75 41 A38 38 0 0 1 86 68" }[s] || "M36 33 A38 38 0 0 1 64 33", f, 12) + `<g transform="rotate(${a} 50 68)">${l("M50 68 V38", "#eef5fb", 5)}</g>` + c(50, 68, 7, "#eef5fb"); },
  clock: () => c(50, 50, 38, "#f3f6f9", 'stroke="#62768a" stroke-width="6"') + l("M50 50 V28", "#22303c", 5) + `<g>${l("M50 50 H68", "#e05563", 4)}<animateTransform attributeName="transform" type="rotate" values="0 50 50;360 50 50" dur="4s" repeatCount="indefinite"/></g>` + c(50, 50, 4, "#22303c"),
  phone: () => `<g transform="rotate(-20 50 50)">${p("M20 34 C20 18 80 18 80 34 V44 H62 V36 H38 V44 H20Z", "#5fb7c9")}</g>` + l("M24 64 q8 -8 16 0 M60 64 q8 -8 16 0 M36 80 q14 -12 28 0", "#9fe0d8", 4),
  team: () => [[24, 40, "#4f9d8f"], [76, 40, "#5b84b8"], [50, 32, "#e3edf5"]].map(([x, y, f]) => p(`M${x - 18} ${y + 50} C${x - 18} ${y + 14} ${x + 18} ${y + 14} ${x + 18} ${y + 50}Z`, f) + c(x, y, 12, "#e4b598")).join("") + l("M44 60 V68 C44 74 56 74 56 68 V60", "#4f7fa6", 3),
  bed: () => r(6, 60, 88, 10, 4, "#dfe8f0") + p("M8 60 L34 34 L42 40 L24 60Z", "#b9c9d8") + c(34, 36, 8, "#e4b598") + p("M36 46 L52 58 L88 52 V60 H24Z", "#5fb7c9") + l("M14 70 V86 M86 70 V86", "#8ea3b3", 5) + c(14, 88, 4, "#54687a") + c(86, 88, 4, "#54687a"),
  person: (s) => p("M18 96 C18 62 82 62 82 96Z", "#5fb7c9") + r(43, 56, 14, 14, 5, "#d9a98a") + c(50, 38, 23, "#e4b598") + c(42, 36, 2.6, "#3a2b27") + c(58, 36, 2.6, "#3a2b27") + (s === "ok" ? l("M41 46 q9 9 18 0", "#8c4f43", 3) : l("M42 50 q8 -6 16 0 M37 29 l8 2 M63 29 l-8 2", "#8c4f43", 2.6) + p("M70 22 q6 8 0 12 q-6 -4 0 -12Z", "#8fd0f2")),
};

export const art = (name) => { const [k, s] = name.split(":"); return (ART[k] || ART.clock)(s); };
export const icon = (name, size = 44) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${art(name)}</svg>`;

/* ---------------- Story panels ---------------- */

export const KIND = {
  good: ["#5fd6a6", "HELPED"], harm: ["#ff7a8a", "MADE IT WORSE"], neutral: ["#b7c4d4", "NO REAL EFFECT"], early: ["#ffc857", "NOT YET"], slow: ["#ffc857", "COST TIME"],
  find: ["#82bdff", "FOUND"], worse: ["#ff7a8a", "GETTING WORSE"], icu: ["#ff7a8a", "INTENSIVE CARE"], well: ["#5fd6a6", "STABLE"],
};
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
export function wrap(s, n, max = 9) {
  const out = [""];
  for (const w of String(s).split(" ")) if ((out.at(-1) + " " + w).trim().length > n) out.push(w); else out[out.length - 1] = (out.at(-1) + " " + w).trim();
  if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/[\s.,;:]+$/, "") + "…"; }
  return out;
}
const FONT = 'font-family="Inter, Segoe UI, Arial, sans-serif"';
export const text = (x, y, s, size, fill, { n = 99, max = 9, lh = 1.32, weight = 400, anchor = "start" } = {}) =>
  `<text ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${wrap(s, n, max).map((t, i) => `<tspan x="${x}" y="${(y + i * size * lh).toFixed(1)}">${esc(t)}</tspan>`).join("")}</text>`;

export const PW = 360, PH = 262;
// One panel: what was done, what it did inside the body. appear = draw the steps in one by one.
export function panel(step, i, { x = 0, y = 0, appear = false } = {}) {
  const [col, tag] = KIND[step.kind], one = step.steps.length === 1;
  const fade = (k) => (appear ? `<animate attributeName="opacity" from="0" to="1" begin="${0.15 + k * 0.7}s" dur="0.5s" fill="freeze"/>` : "");
  const o = appear ? 'opacity="0"' : "";
  let g = r(0, 0, PW, PH, 14, "#101a25", `stroke="${col}" stroke-opacity=".55" stroke-width="1.5"`) + text(14, 22, `${i} · ${step.min} MIN`, 10, "#9fb2cc", { weight: 700 }) + text(PW - 14, 22, tag, 10, col, { weight: 700, anchor: "end" }) + text(14, 42, step.title, 14, "#f1f6fc", { weight: 700, n: 46, max: 1 });
  if (one) g += `<g ${o}><g transform="translate(16 66) scale(1.2)">${art(step.steps[0][0])}</g>${fade(0)}</g><g ${o}>${text(156, 80, step.text, 12.5, "#dbe6f6", { n: 29, max: 10, lh: 1.38 })}${fade(1)}</g>`;
  else {
    const n = step.steps.length, w = (PW - 20) / n;
    step.steps.forEach(([a, cap], k) => {
      const cx = 10 + w * (k + 0.5);
      g += `<g ${o}>${c(cx, 100, 44, "#1b2936")}<g transform="translate(${cx - 36} 64) scale(.72)">${art(a)}</g>${text(cx, 160, cap, 11.5, "#f1f6fc", { n: n === 2 ? 26 : 17, max: 2, weight: 600, anchor: "middle" })}${k ? l(`M${cx - w / 2 - 7} 100 h13 m-5 -5 l5 5 l-5 5`, col, 2.5) : ""}${fade(k)}</g>`;
    });
    g += `<g ${o}>${text(14, 196, step.text, 11.5, "#c9d6e6", { n: 59, max: 5, lh: 1.34 })}${fade(n)}</g>`;
  }
  return `<g transform="translate(${x} ${y})">${g}</g>`;
}
export const panelSVG = (step, i, appear) => `<svg viewBox="-1 -1 ${PW + 2} ${PH + 2}" width="100%" role="img" aria-label="${esc(step.title + ". " + step.text)}">${panel(step, i, { appear })}</svg>`;

// The whole case as one picture: heading, trend lines and every panel
export function storyboard(s, sc, cols = 3) {
  const W = cols * (PW + 14) + 26, rows = Math.ceil(s.log.length / cols), top = 248, H = top + rows * (PH + 14) + 46;
  let g = `<rect width="${W}" height="${H}" fill="#0a1119"/>` + text(20, 40, `Treating Shiraz: ${s.c.title.toLowerCase()}`, 24, "#f1f6fc", { weight: 700, n: cols > 1 ? 70 : 28, max: 1 });
  g += text(20, 64, `${s.c.answer} · ${s.result === "well" ? "stable" : "moved to intensive care"} after ${Math.round(s.min)} min · score ${sc.pts}/100`, 12.5, "#9fe0d8", { n: cols > 1 ? 120 : 52, max: 2 });
  const gx = 20, gy = 104, gw = W - 40, gh = 112, T = s.trend, tm = Math.max(1, s.min);
  g += r(gx, gy, gw, gh, 10, "#101a25");
  for (const [k, lo, hi, col] of [["hr", 20, 220, "#5fd6a6"], ["sys", 20, 220, "#ff8d86"], ["spo2", 60, 100, "#82bdff"]])
    g += l("M" + T.map((t) => `${(gx + 12 + ((gw - 24) * t.min) / tm).toFixed(1)} ${(gy + gh - 10 - ((gh - 20) * (Math.min(hi, t[k]) - lo)) / (hi - lo)).toFixed(1)}`).join(" L"), col, 2.2);
  g += text(gx + 4, gy - 10, "Pulse", 11, "#5fd6a6", { weight: 700 }) + text(gx + 50, gy - 10, "Upper blood pressure", 11, "#ff8d86", { weight: 700 }) + text(gx + 182, gy - 10, "Oxygen", 11, "#82bdff", { weight: 700 });
  g += text(gx, gy + gh + 16, "arrival", 10, "#9fb2cc") + text(gx + gw, gy + gh + 16, `${Math.round(s.min)} min`, 10, "#9fb2cc", { anchor: "end" });
  s.log.forEach((p0, i) => { g += panel(p0, i + 1, { x: 20 + (i % cols) * (PW + 14), y: top + Math.floor(i / cols) * (PH + 14) }); });
  g += text(20, H - 18, "Made-up teaching case. Not medical advice; follow local guidelines.", 11, "#9fb2cc");
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${g}</svg>`, W, H };
}
