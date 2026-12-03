// Draws the T-shirt prints as transparent PNG files. Canvas: 200 × 260 units, 800 × 1040 px.
import fs from "node:fs";
import opentype from "opentype.js";
import { Resvg } from "@resvg/resvg-js";
const out = "../assets/tees/";
fs.mkdirSync(out, { recursive: true });
const font = (pkg, set = "latin") => {
  const b = fs.readFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-${set}-400-normal.woff`);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const anton = font("anton"), bebas = font("bebas-neue"), pacifico = font("pacifico"), righteous = font("righteous"), rozha = font("rozha-one", "devanagari");
// Text scaled to a width, centred on cx, with its top edge at y. Returns the bottom edge.
let bottom = 0;
function text(f, s, y, width, fill, cx = 100) {
  const glyphs = (size) => { const p = new opentype.Path(); let x = 0; for (const c of s) { const g = f.charToGlyph(c); p.extend(g.getPath(x, 0, size)); x += g.advanceWidth * size / f.unitsPerEm; } return p; };
  const b = glyphs(100).getBoundingBox(), k = width / (b.x2 - b.x1);
  bottom = y + (b.y2 - b.y1) * k;
  return `<path fill="${fill}" transform="translate(${(cx - width / 2 - b.x1 * k).toFixed(2)} ${(y - b.y1 * k).toFixed(2)})" d="${glyphs(100 * k).toPathData(1)}"/>`;
}
const save = (name, body) => fs.writeFileSync(`${out}${name}.png`, new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1040" viewBox="0 0 200 260">${body}</svg>`).render().asPng());

// Chai
const cream = "#F8E7C9";
save("chai", `<g fill="none" stroke="${cream}" stroke-width="7" stroke-linecap="round">${[70, 100, 130].map((x) => `<path d="M${x},56 c-14,-14 14,-26 0,-46"/>`).join("")}</g>`
  + text(rozha, "चाय", 70, 180, cream) + text(bebas, "GARAM MASALA CHAI", bottom + 14, 180, "#F0A63C"));
save("chai-back", text(bebas, "ONE MORE CUP", 10, 120, cream));

// Dieline
{
  const x = [14, 24, 74, 100, 150, 176], t = 62, b = 150, cut = "#D6187A", fold = "#0B8FBF";
  let d = `M${x[1]},${t} L${x[0]},${t + 7} V${b - 7} L${x[1]},${b} `;
  const flaps = [];
  for (const [i, h] of [[1, 36], [2, 22], [3, 36], [4, 22]]) {
    flaps.push(`M${x[i]},${t} l3,${-h} H${x[i + 1] - 3} L${x[i + 1]},${t}`, `M${x[i]},${b} l3,${h} H${x[i + 1] - 3} L${x[i + 1]},${b}`);
  }
  d += flaps.join(" ") + ` M${x[5]},${t} V${b}`;
  const folds = `M${x[1]},${t} H${x[5]} M${x[1]},${b} H${x[5]} ` + x.slice(1, 5).map((v) => `M${v},${t} V${b}`).join(" ");
  save("dieline", `<g transform="translate(5 -18)" fill="none" stroke-linejoin="round"><path d="${folds}" stroke="${fold}" stroke-width="2.4" stroke-dasharray="6 4"/><path d="${d}" stroke="${cut}" stroke-width="3"/></g>`
    + text(anton, "SOME ASSEMBLY", 182, 144, "#1A1A1A") + text(anton, "REQUIRED", bottom + 6, 144, "#1A1A1A"));
  save("dieline-back", `<g fill="none" stroke="#1A1A1A" stroke-width="9" stroke-linejoin="miter">${[74, 126].map((v) => `<path d="M${v},78 V18 M${v - 18},36 L${v},16 L${v + 18},36"/>`).join("")}<path d="M44,92 H156"/></g>` + text(anton, "THIS SIDE UP", 106, 112, "#1A1A1A"));
}

// Kerning
save("kerning", text(anton, "rn", 10, 86, "#151515") + text(bebas, "IS NOT", bottom + 11, 86, "#C2331F") + text(anton, "m", bottom + 11, 86, "#151515"));
save("kerning-back", text(bebas, "KERN WITH CARE", 10, 130, "#151515"));

// Inks
{
  let y = 8, s = "";
  for (const [w, c] of [["CYAN", "#00A0DC"], ["MAGENTA", "#E0107F"], ["YELLOW", "#F5C400"], ["BLACK", "#161616"]]) { s += text(anton, w, y, 150, c); y = bottom + 7; }
  save("inks", s);
  save("inks-back", ["#00A0DC", "#E0107F", "#F5C400", "#161616"].map((c, i) => `<rect x="${52 + i * 24}" y="12" width="24" height="24" fill="${c}"/>`).join(""));
}

// Mandu
{
  const sand = "#F6DDB0", navy = "#1F3552";
  const stripes = [70, 84, 97, 109].map((y, i) => `<rect x="20" y="${y}" width="160" height="${3 + i * 1.6}" fill="${navy}"/>`).join("");
  const arch = (x, w, h, base) => `M${x},${base} v${-h} q0,${-w * .45} ${w / 2},${-w * .8} q${w / 2},${w * .35} ${w / 2},${w * .8} v${h} Z`;
  const dome = (x, r, y) => `M${x - r},${y} q0,${-r * 1.15} ${r},${-r * 1.35} q${r},${r * .2} ${r},${r * 1.35} Z M${x - 1},${y - r * 1.3} h2 v-9 h-2 Z`;
  save("mandu", `<circle cx="100" cy="76" r="66" fill="#F08A3C"/>${stripes}`
    + `<path fill="${sand}" d="M14,120 H186 V168 H14 Z M30,108 H62 V120 H30 Z M84,102 H116 V120 H84 Z M138,108 H170 V120 H138 Z ${dome(46, 17, 108)} ${dome(100, 18, 102)} ${dome(154, 17, 108)}"/>`
    + `<path fill="${navy}" d="${[0, 1, 2, 3, 4, 5].map((i) => arch(22 + i * 27, 20, 20, 168)).join(" ")}"/>`
    + text(righteous, "MANDU", 180, 172, sand) + text(bebas, "MADHYA PRADESH", bottom + 8, 110, "#F08A3C"));
  save("mandu-back", text(righteous, "MANDU", 10, 90, sand));
}

// Mango
save("mango", `<path d="M112,40 C150,36 176,66 170,104 C164,142 128,160 92,152 C58,145 30,122 34,104 C38,90 60,92 72,76 C82,60 90,43 112,40 Z" fill="#FFB320"/>`
  + `<path d="M112,40 C150,36 176,66 170,104 C164,142 128,160 92,152 C130,146 152,112 148,82 C146,62 132,46 112,40 Z" fill="#F0642D"/>`
  + `<path d="M64,108 C76,104 86,94 92,82" fill="none" stroke="#FFE7A6" stroke-width="7" stroke-linecap="round"/>`
  + `<path d="M114,42 C113,32 116,24 122,16" fill="none" stroke="#FFF3D6" stroke-width="5" stroke-linecap="round"/><path d="M118,28 C92,30 72,20 62,4 C88,0 110,8 118,28 Z" fill="#A9D46B"/>`
  + text(pacifico, "Aam season", 172, 180, "#FFF3D6"));
save("mango-back", text(pacifico, "Aam season", 8, 100, "#FFF3D6"));
