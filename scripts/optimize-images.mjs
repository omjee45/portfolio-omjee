import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const INPUT_DIR = path.join(ROOT, "raw-screenshots");
const OUTPUT_DIR = path.join(ROOT, "src", "assets", "projects");
const MANIFEST_PATH = path.join(OUTPUT_DIR, "manifest.json");
const MAX_WIDTH = 1400;
const QUALITY = 78;
const MAX_BYTES = 120 * 1024; // 120 KB hard limit
const VALID_EXT = new Set([".png", ".jpg", ".jpeg"]);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function run() {
  ensureDir(INPUT_DIR);
  ensureDir(OUTPUT_DIR);

  const manifest = {};
  const entries = fs.readdirSync(INPUT_DIR, { withFileTypes: true });
  const slugDirs = entries.filter((e) => e.isDirectory());

  if (slugDirs.length === 0) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify({}, null, 2) + "\n", "utf8");
    console.log("No project folders found in raw-screenshots/. Wrote empty manifest.json.");
    return;
  }

  let processed = 0;

  for (const dir of slugDirs) {
    const slug = dir.name;
    const srcSlugDir = path.join(INPUT_DIR, slug);
    const outSlugDir = path.join(OUTPUT_DIR, slug);
    const files = fs
      .readdirSync(srcSlugDir, { withFileTypes: true })
      .filter((f) => f.isFile() && VALID_EXT.has(path.extname(f.name).toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name));

    if (files.length === 0) continue;

    ensureDir(outSlugDir);
    manifest[slug] = [];

    for (const file of files) {
      const inputPath = path.join(srcSlugDir, file.name);
      const baseName = path.basename(file.name, path.extname(file.name));
      const outFileName = `${baseName}.webp`;
      const outputPath = path.join(outSlugDir, outFileName);

      // Resize max width 1400px, strip metadata (sharp strips by default without withMetadata()), convert to WebP
      const info = await sharp(inputPath)
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      if (stats.size > MAX_BYTES) {
        fs.unlinkSync(outputPath);
        throw new Error(
          `Image "${slug}/${outFileName}" is ${(stats.size / 1024).toFixed(1)} KB, exceeding the 120 KB limit. Resize/crop the source image or lower complexity.`
        );
      }

      manifest[slug].push({
        file: `${slug}/${outFileName}`,
        width: info.width,
        height: info.height,
        bytes: stats.size,
        alt: `${slug} screenshot — ${baseName.replace(/[-_]+/g, " ")}`,
        caption: "",
      });

      processed += 1;
      console.log(
        `OK ${slug}/${outFileName} (${info.width}x${info.height}, ${(stats.size / 1024).toFixed(1)} KB)`
      );
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Done. Optimized ${processed} image(s) -> src/assets/projects/manifest.json`);
}

run().catch((err) => {
  console.error("Image optimization failed:", err.message || err);
  process.exit(1);
});
