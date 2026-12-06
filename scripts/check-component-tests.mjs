// Enforces the unit test rules:
// 1. Every component in src/components (a folder with index.ts or index.tsx)
//    has a __tests__ folder containing at least one *.test.tsx file.
// 2. Test files only live inside __tests__ folders.
import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";

const SRC = join(import.meta.dirname, "..", "src");
const COMPONENTS = join(SRC, "components");
const TEST_FILE = /\.test\.tsx?$/;

const isDir = (path) => statSync(path).isDirectory();
const rel = (path) => relative(process.cwd(), path);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return isDir(path) ? [path, ...walk(path)] : [path];
  });
}

const errors = [];

if (existsSync(COMPONENTS)) {
  const componentDirs = walk(COMPONENTS)
    .filter(isDir)
    .filter((dir) => {
      const entries = readdirSync(dir);
      return entries.includes("index.tsx") || entries.includes("index.ts");
    });

  for (const dir of componentDirs) {
    const testsDir = join(dir, "__tests__");
    const hasTest =
      existsSync(testsDir) && readdirSync(testsDir).some((name) => name.endsWith(".test.tsx"));
    if (!hasTest) errors.push(`${rel(dir)}  has no __tests__/*.test.tsx`);
  }
}

for (const file of walk(SRC)) {
  if (TEST_FILE.test(basename(file)) && basename(dirname(file)) !== "__tests__") {
    errors.push(`${rel(file)}  test files must live in a __tests__ folder`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`\n✖ ${errors.length} unit test rule violation(s)`);
  process.exit(1);
}
console.log("✓ Every component has a unit test in __tests__");
