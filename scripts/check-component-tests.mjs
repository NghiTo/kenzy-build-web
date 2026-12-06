// Fails when a component in src/components has no unit test.
// A component is any folder containing index.ts or index.tsx;
// it must also contain at least one *.test.tsx file.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..", "src", "components");

function findComponentDirs(dir) {
  const entries = readdirSync(dir);
  const subdirs = entries.map((name) => join(dir, name)).filter((path) => statSync(path).isDirectory());
  const isComponent = entries.includes("index.tsx") || entries.includes("index.ts");
  return [...(isComponent ? [dir] : []), ...subdirs.flatMap(findComponentDirs)];
}

const missing = existsSync(ROOT)
  ? findComponentDirs(ROOT).filter((dir) => !readdirSync(dir).some((name) => name.endsWith(".test.tsx")))
  : [];

if (missing.length > 0) {
  console.error(missing.map((dir) => `${relative(process.cwd(), dir)}  has no *.test.tsx`).join("\n"));
  console.error(`\n✖ ${missing.length} component(s) without unit tests`);
  process.exit(1);
}
console.log("✓ Every component has a unit test");
