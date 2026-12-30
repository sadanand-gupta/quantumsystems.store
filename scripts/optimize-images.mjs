// Converts originals in _source/original-images to optimised WebP in public/images.
// Usage: npm run images
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "_source/original-images";
const jobs = [
  ["logo.png", "brand/quantum-systems-logo.webp", 600, "png"],
  ["logo.png", "brand/quantum-systems-logo.png", 600, "pngonly"],
  ["hero.jpeg", "business/laptops-hero.webp", 1600, "crop-hero"],
  ["refurbished-laptops.jpg", "services/refurbished-laptops.webp", 900],
  ["new-laptops.jpg", "services/new-laptops.webp", 900],
  ["desktop-repair.jpeg", "services/desktop-repair.webp", 900],
  ["laptop-repair.jpeg", "services/laptop-repair.webp", 900],
  ["mac-repair.jpg", "services/mac-repair.webp", 900],
  ["chip-level.jpeg", "services/chip-level-repair.webp", 900],
  ["printer-repair.jpeg", "services/printer-repair.webp", 900],
  ["nas-server.jpg", "services/nas-server.webp", 900],
  ["antivirus.png", "services/antivirus.webp", 700],
  ["ms-office.png", "services/ms-office.webp", 700],
  ["adobe.jpg", "services/adobe.webp", 700],
  ["operating-systems.png", "services/operating-systems.webp", 900],
  ["laptop-rental.png", "services/laptop-rental.webp", 800],
  ["desktop-rental.jpg", "services/desktop-rental.webp", 800],
  ["network-rental.jpg", "services/network-rental.webp", 800],
  ["mac-rental.png", "services/mac-rental.webp", 800],
  ["projector-rental.png", "services/projector-rental.webp", 800],
  ["cctv-camera.jpg", "services/cctv-camera.webp", 1000],
  ["cctv-dome.jpg", "services/cctv-dome.webp", 1000],
  ["interactive-panel.svg", "services/interactive-panel.webp", 1200],
  ["about.png", "business/about.webp", 1000],
  ["client-lucas-tvs.png", "clients/lucas-tvs.webp", 420, "trim"],
  ["client-unislink.jpg", "clients/unislink.webp", 420, "trim"],
  ["client-rajalakshmi-school-of-business.jpg", "clients/rajalakshmi-school-of-business.webp", 420, "trim"],
  ["client-sibas-ultrasonics.png", "clients/sibas-ultrasonics.webp", 420, "trim"],
  ["client-great-lakes.png", "clients/great-lakes.webp", 420, "trim"],
  ["client-crystal-delta.png", "clients/crystal-delta.webp", 420, "trim"],
  ["client-aravind-laboratories.jpg", "clients/aravind-laboratories.webp", 420, "trim"],
  ["client-amshuhu-itech.png", "clients/amshuhu-itech.webp", 420, "trim"],
  ["client-geekayvee-hydraulics.png", "clients/geekayvee-hydraulics.webp", 420, "trim"],
  ["client-growsmart.png", "clients/growsmart.webp", 420, "trim"],
];

for (const [src, out, width, kind] of jobs) {
  const inPath = path.join(SRC, src);
  const outPath = path.join("public/images", out);
  try { await stat(inPath); } catch { console.log("skip (missing)", src); continue; }
  await mkdir(path.dirname(outPath), { recursive: true });
  try {
    let img = sharp(inPath).rotate();
    // hero: original has large empty white margin above the laptops
    if (kind === "crop-hero") img = img.extract({ left: 150, top: 850, width: 3800, height: 1900 });
    // client logos: cut the empty margin so every logo fills its card
    if (kind === "trim") img = img.trim({ threshold: 18 });
    img = img.resize({ width, withoutEnlargement: true });
    if (kind === "pngonly") await img.png({ compressionLevel: 9 }).toFile(outPath);
    else await img.webp({ quality: kind === "png" ? 90 : 78 }).toFile(outPath);
  } catch (e) { console.log("FAILED", src, String(e.message)); continue; }
  const m = await sharp(outPath).metadata();
  console.log(out, `${m.width}x${m.height}`, (await stat(outPath)).size);
}
