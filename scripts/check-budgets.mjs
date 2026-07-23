import { readFile, readdir } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import path from "node:path";

const nextDir = path.resolve(".next");
const manifest = JSON.parse(
  await readFile(path.join(nextDir, "build-manifest.json"), "utf8"),
);

async function gzipTotal(relativeFiles) {
  let total = 0;
  for (const file of relativeFiles)
    total += gzipSync(await readFile(path.join(nextDir, file)), {
      level: 9,
    }).byteLength;
  return total;
}

function kilobytes(bytes) {
  return Math.round(bytes / 102.4) / 10;
}
function assertBudget(label, bytes, limitKilobytes) {
  const actual = kilobytes(bytes);
  process.stdout.write(
    `${label}: ${actual} kB gzip (limit ${limitKilobytes} kB)\n`,
  );
  if (actual > limitKilobytes)
    throw new Error(`${label} exceeds its gzip budget.`);
}

const sharedBytes = await gzipTotal(manifest.rootMainFiles);
assertBudget("Shared framework and application shell", sharedBytes, 140);

const chunkDir = path.join(nextDir, "static", "chunks");
const chunkNames = await readdir(chunkDir);
const publicCss = [];
const threeChunks = [];
for (const name of chunkNames) {
  const file = path.join(chunkDir, name);
  if (name.endsWith(".css")) {
    const source = await readFile(file, "utf8");
    if (source.includes(".home-hero") || source.includes(".site-header"))
      publicCss.push(`static/chunks/${name}`);
  } else if (name.endsWith(".js")) {
    const source = await readFile(file, "utf8");
    if (
      source.includes("WebGLRenderer") ||
      source.includes('frameloop:"demand"')
    )
      threeChunks.push(`static/chunks/${name}`);
  }
}

assertBudget("Public critical CSS", await gzipTotal(publicCss), 35);
const threeBytes = await gzipTotal(threeChunks);
process.stdout.write(
  `Optional Three/R3F chunks detected directly: ${kilobytes(threeBytes)} kB gzip\n`,
);
if (
  process.env.NEXT_PUBLIC_ENABLE_THREE === "true" &&
  kilobytes(threeBytes) > 160
) {
  throw new Error(
    "Three is enabled but its directly detected chunks exceed the 160 kB admission budget.",
  );
}
