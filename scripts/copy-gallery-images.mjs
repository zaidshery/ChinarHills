#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function isImage(name) {
  return /\.(jpe?g|png|webp|gif|avif)$/i.test(name);
}

async function copyRecursive(srcDir, destDir) {
  const entries = await fs.readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) {
      await copyRecursive(srcPath, destDir);
    } else if (entry.isFile() && isImage(entry.name)) {
      const destPath = path.join(destDir, entry.name);
      await fs.copyFile(srcPath, destPath);
      console.log(`copied ${srcPath} -> ${destPath}`);
    }
  }
}

async function main() {
  const src = process.argv[2];
  if (!src) {
    console.error("Usage: node scripts/copy-gallery-images.mjs <source-folder>");
    process.exit(1);
  }

  const absSrc = path.resolve(src);
  const dest = path.join(process.cwd(), "public", "chinar-hills", "gallery");
  await ensureDir(dest);

  try {
    await copyRecursive(absSrc, dest);
    console.log("Done. Images copied to:", dest);
  } catch (err) {
    console.error("Error copying files:", err);
    process.exit(1);
  }
}

main();
