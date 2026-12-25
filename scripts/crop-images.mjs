// Кадри з оригіналів клієнта (src/assets/images) у src/assets/crops: node scripts/crop-images.mjs
// facade: вертикальний фрагмент стіни для вулиці; strip: горизонтальний фрагмент для підбору; wide: великий кадр.
// [x, y, ширина, висота] у частках оригіналу. Без фільтрів і корекції кольору.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/assets");
const shots = {
  "park-avenue": { facade: [0.32, 0.25, 0.2, 0.466], strip: [0.3, 0.3, 0.27, 0.4], wide: [0, 0.06, 1, 0.848] },
  "novi-vovchyntsi": { facade: [0.594, 0.458, 0.11, 0.403], strip: [0.55, 0.56, 0.31, 0.22], wide: [0, 0.2, 1, 0.762] },
  "green-park": { facade: [0.53, 0.28, 0.12, 0.48], strip: [0.22, 0.36, 0.5, 0.283], wide: [0, 0.17, 1, 0.686] },
  "alpiiskyi": { facade: [0.25, 0, 0.149, 0.7], strip: [0.13, 0.08, 0.56, 0.33], wide: [0, 0, 1, 0.762] },
  "opryshivska-nova-istoriia": { facade: [0.395, 0.36, 0.0815, 0.42], strip: [0.335, 0.52, 0.245, 0.106], wide: [0, 0.25, 1, 0.682] },
  "lypky-premium": { facade: [0.525, 0.325, 0.093, 0.5], strip: [0.47, 0.48, 0.29, 0.132], wide: [0, 0.2, 1, 0.714] },
  "lake-park": { facade: [0.625, 0, 0.1275, 0.575], strip: [0.45, 0.36, 0.52, 0.181], wide: [0, 0.1, 1, 0.572] },
  "kaskad-yarko-5": { facade: [0.1, 0, 0.113, 0.66], strip: [0, 0.25, 0.43, 0.178], wide: [0, 0, 1, 0.711] },
  "avtohraf": { facade: [0.42, 0.305, 0.083, 0.515], strip: [0.2, 0.43, 0.4, 0.178], wide: [0, 0.17, 1, 0.761] },
  "uptown": { facade: [0.635, 0.15, 0.065, 0.34], strip: [0.585, 0.36, 0.285, 0.122], wide: [0, 0.1, 1, 0.768] },
  "akvareli": { facade: [0.545, 0, 0.09, 0.7], strip: [0.19, 0.36, 0.57, 0.203], wide: [0, 0.05, 1, 0.762] },
  "delivered-lypky": { wide: [0, 0.2, 1, 0.762] },
  "delivered-opryshivska-sloboda": { wide: [0, 0.08, 1, 0.806] },
  // Оригінал 613×613 px, круглий чорно-білий: беремо прямокутник, що вписується в коло.
  "delivered-kalynova-sloboda": { wide: [0.105, 0.2, 0.79, 0.6] },
};
const maxWidth = { facade: 480, strip: 1200, wide: 2048 };

fs.mkdirSync(path.join(root, "crops"), { recursive: true });
for (const [name, set] of Object.entries(shots)) {
  const source = ["jpg", "png"].map((e) => path.join(root, "images", `${name}.${e}`)).find((f) => fs.existsSync(f));
  if (!source) { console.log(`немає оригіналу: ${name}`); continue; }
  const { width, height } = await sharp(source).metadata();
  for (const [shot, [x, y, w, h]] of Object.entries(set)) {
    const left = Math.round(x * width), top = Math.round(y * height);
    const area = { left, top, width: Math.min(Math.round(w * width), width - left), height: Math.min(Math.round(h * height), height - top) };
    const info = await sharp(source).extract(area).resize({ width: maxWidth[shot], withoutEnlargement: true })
      .jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(root, "crops", `${name}--${shot}.jpg`));
    console.log(`${name}--${shot} ${info.width}×${info.height}`);
  }
}
