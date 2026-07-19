import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const generatedDirectory = join(process.cwd(), "src", "generated", "prisma");

async function normalizeDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) {
        await normalizeDirectory(path);
        return;
      }

      if (!entry.isFile() || !entry.name.endsWith(".ts")) {
        return;
      }

      const original = await readFile(path, "utf8");
      const normalized = original.replace(/[\t ]+(?=\r?\n)/g, "");

      if (normalized !== original) {
        await writeFile(path, normalized, "utf8");
      }
    }),
  );
}

await normalizeDirectory(generatedDirectory);
