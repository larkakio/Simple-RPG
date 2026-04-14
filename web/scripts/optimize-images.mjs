import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pub = join(__dirname, "..", "public");

async function main() {
  const iconPath = join(pub, "icon.jpg");
  const thumbPath = join(pub, "og-thumbnail.jpg");

  const iconBuf = readFileSync(iconPath);
  const iconOut = await sharp(iconBuf)
    .resize(1024, 1024, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  writeFileSync(iconPath, iconOut);

  const thumbBuf = readFileSync(thumbPath);
  const w = 1200;
  const h = Math.round(w / 1.91);
  const thumbOut = await sharp(thumbBuf)
    .resize(w, h, { fit: "cover", position: "centre" })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();

  writeFileSync(thumbPath, thumbOut);

  const { statSync } = await import("node:fs");
  console.log("icon.jpg", statSync(iconPath).size, "bytes", "1024x1024");
  console.log("og-thumbnail.jpg", statSync(thumbPath).size, "bytes", `${w}x${h}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
