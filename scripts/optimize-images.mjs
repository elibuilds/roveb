// Makes resized WebP copies of the photos and renders in public/, for lib/image-loader.ts.
//
//   public/projects/herman/TWO STOREY/01.jpg  ->  public/img/projects-herman-two-storey-01-<hash>-<width>.webp
//
// It runs before `npm run dev` and `npm run build`. Copies that already exist are
// kept, so after the first run it takes about a second. The file names carry a
// hash of the original, so a changed image gets new names and the copies can be
// cached forever (see public/_headers). public/img is not committed;
// lib/image-manifest.json is.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outDir = path.join(publicDir, "img");
const manifestPath = path.join(root, "lib", "image-manifest.json");

// Keep in step with images.deviceSizes and images.imageSizes in next.config.ts.
const WIDTHS = [384, 640, 1080, 1600, 1920];
const QUALITY = 78;
// Small icons and files used outside <Image> stay as they are.
const SKIP = new Set(["apple-touch-icon.png", "favicon.png", "rovebfavicon.png"]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return full === outDir ? [] : walk(full);
    return /\.(jpe?g|png)$/i.test(entry.name) && !SKIP.has(entry.name) ? [full] : [];
  });
}

function slug(relative) {
  return relative
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function writeManifest(manifest) {
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  // Without copies, the loader serves the original files: slower, but not broken.
  console.warn("optimize-images: sharp is not installed, so images are served unresized.");
  writeManifest({});
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};
const keep = new Set();
let made = 0;

for (const file of walk(publicDir).sort()) {
  const relative = path.relative(publicDir, file).split(path.sep).join("/");
  const hash = createHash("sha1").update(fs.readFileSync(file)).digest("hex").slice(0, 8);
  const name = `${slug(relative)}-${hash}`;
  manifest[`/${relative}`] = name;

  for (const width of WIDTHS) {
    const output = `${name}-${width}.webp`;
    keep.add(output);
    if (fs.existsSync(path.join(outDir, output))) continue;
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(path.join(outDir, output));
    made += 1;
  }
}

// Remove copies of images that were changed or deleted.
for (const file of fs.readdirSync(outDir)) {
  if (!keep.has(file)) fs.rmSync(path.join(outDir, file));
}

writeManifest(manifest);
console.log(`optimize-images: ${Object.keys(manifest).length} images, ${made} new copies.`);
