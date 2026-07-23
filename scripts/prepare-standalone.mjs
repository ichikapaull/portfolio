import { cpSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const projectRoot = process.cwd();
const standaloneRoot = resolve(projectRoot, ".next/standalone");

if (!existsSync(standaloneRoot)) {
  throw new Error(
    "Next.js standalone output is missing. Run next build first.",
  );
}

const staticSource = resolve(projectRoot, ".next/static");
const staticTarget = resolve(standaloneRoot, ".next/static");
const publicSource = resolve(projectRoot, "public");
const publicTarget = resolve(standaloneRoot, "public");
const sharpRuntimeSource = resolve(projectRoot, "node_modules/@img");
const sharpRuntimeTarget = resolve(standaloneRoot, "node_modules/@img");

mkdirSync(resolve(standaloneRoot, ".next"), { recursive: true });
cpSync(staticSource, staticTarget, { recursive: true, force: true });

if (existsSync(publicSource)) {
  cpSync(publicSource, publicTarget, { recursive: true, force: true });
}

// Turbopack's standalone trace can omit native Sharp binaries even when the
// packages are installed. Copy the installed platform package so local and
// container production runtimes exercise the same image pipeline.
if (existsSync(sharpRuntimeSource)) {
  cpSync(sharpRuntimeSource, sharpRuntimeTarget, {
    recursive: true,
    force: true,
  });
}

console.info("Prepared standalone output with static and public assets.");
