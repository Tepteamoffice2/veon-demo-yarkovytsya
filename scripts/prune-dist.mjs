// Прибирає зі збірки кадри, на які не посилається сторінка: Astro лишає поруч із webp/avif повні вихідні файли.
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve("dist");
const files = fs.readdirSync(dist, { recursive: true }).map((f) => path.join(dist, String(f))).filter((f) => fs.statSync(f).isFile());
const text = files.filter((f) => /\.(html|css|js)$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const unused = files.filter((f) => /\.(jpe?g|png|webp|avif)$/.test(f) && !text.includes(path.basename(f)));
for (const f of unused) fs.unlinkSync(f);
console.log(`prune-dist: прибрано файлів: ${unused.length}`);
