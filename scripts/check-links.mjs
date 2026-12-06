#!/usr/bin/env node
/**
 * Verifies that internal links and asset references in the generated site resolve
 * to a file on disk. External URLs, fragments, and data/mailto links are skipped.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "exampleSite/public");
const failures = [];

async function* walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      yield* walk(path);
    } else if (extname(entry.name) === ".html") {
      yield path;
    }
  }
}

async function exists(path) {
  try {
    const info = await stat(path);
    return info.isFile();
  } catch {
    return false;
  }
}

function internalTarget(raw) {
  if (
    raw.startsWith("http://") ||
    raw.startsWith("https://") ||
    raw.startsWith("mailto:") ||
    raw.startsWith("tel:") ||
    raw.startsWith("data:") ||
    raw.startsWith("#")
  ) {
    return null;
  }
  return raw.split("#")[0].split("?")[0];
}

for await (const file of walk(root)) {
  const html = await readFile(file, "utf8");
  const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);

  for (const reference of references) {
    const target = internalTarget(reference);
    if (!target) {
      continue;
    }

    const relative = target.replace(/^\//, "");
    const candidate = join(root, relative);
    const candidates = target.endsWith("/")
      ? [join(candidate, "index.html")]
      : [candidate, join(candidate, "index.html")];

    let found = false;
    for (const path of candidates) {
      if (await exists(path)) {
        found = true;
        break;
      }
    }

    if (!found) {
      failures.push(`${file.replace(`${root}/`, "")} -> ${reference}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`Broken internal references (${failures.length}):`);
  for (const failure of failures) {
    console.error(`  ${failure}`);
  }
  process.exit(1);
}

console.log("All internal links and asset references resolve.");
