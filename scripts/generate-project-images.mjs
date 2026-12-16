import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const projects = JSON.parse(
  await fs.readFile(
    new URL("../app/lib/projects.json", import.meta.url),
    "utf8",
  ),
);
const output = new URL("../public/social/projects/", import.meta.url);
await fs.mkdir(output, { recursive: true });
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function wrap(text, limit) {
  const lines = [];
  for (const word of text.split(/\s+/)) {
    if (!lines.length || lines.at(-1).length + word.length + 1 > limit)
      lines.push(word);
    else lines[lines.length - 1] += ` ${word}`;
  }
  return lines;
}
for (const project of projects) {
  const source = new URL(`../public${project.screenshot}`, import.meta.url);
  const screenshot = await sharp(await fs.readFile(source))
    .resize(540, 390, { fit: "contain", background: "#eeeee7" })
    .png()
    .toBuffer();
  const title = wrap(project.name, 18);
  const description = wrap(
    project.description
      .replace(/^[\u0600-\u06ff]+\s*[—–-]\s*/, "")
      .split(/\.\s/)[0] + ".",
    37,
  ).slice(0, 5);
  const top = 200 + title.length * 54;
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#f7f6f2"/><path d="M48 47h8l16 16 16-16h8v44H86V63L72 77 58 63v28H48Z" fill="#252820"/><text x="112" y="76" font-family="DejaVu Sans" font-size="20" fill="#252820">Muhammad Said</text><text x="48" y="173" font-family="DejaVu Sans" font-size="15" letter-spacing="3" fill="#ac4c2d">SELECTED WORK / ${escape(project.index)}</text>${title.map((line, i) => `<text x="48" y="${232 + i * 54}" font-family="DejaVu Sans" font-weight="600" font-size="45" fill="#252820">${escape(line)}</text>`).join("")}${description.map((line, i) => `<text x="48" y="${top + 32 + i * 29}" font-family="DejaVu Sans" font-size="21" fill="#666960">${escape(line)}</text>`).join("")}<rect x="612" y="143" width="540" height="390" rx="8" fill="#eeeee7"/><text x="48" y="583" font-family="DejaVu Sans" font-size="16" fill="#666960">${escape(project.stack.slice(0, 4).join("  /  "))}</text><text x="1152" y="583" text-anchor="end" font-family="DejaVu Sans" font-size="14" fill="#666960">PROJECT BY MUHAMMAD SAID</text></svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: screenshot, left: 612, top: 143 }])
    .png()
    .toFile(fileURLToPath(new URL(`${project.id}.png`, output)));
}
console.log(
  `Generated ${projects.length} project sharing images (1200 × 630).`,
);
