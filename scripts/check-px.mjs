// Fails when a px value in src/ is not a multiple of 8.
// Exceptions: border/outline widths of 1px or 2px, and lines marked with a
// `px-exception:` comment (only for exceptions the project owner approved).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..", "src");
const EXTENSIONS = [".ts", ".tsx", ".css"];
const PX_PATTERN = /(?<![\w.-])(\d+(?:\.\d+)?)px\b/g;
const BORDER_LINE = /\b(border|outline|borderWidths)\b|\bthin\b|\bthick\b/;
const EXCEPTION_MARKER = /px-exception:/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return EXTENSIONS.some((ext) => name.endsWith(ext)) ? [path] : [];
  });
}

const errors = [];
for (const file of walk(ROOT)) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      if (EXCEPTION_MARKER.test(line)) return;
      for (const match of line.matchAll(PX_PATTERN)) {
        const value = Number(match[1]);
        if (value % 8 === 0) continue;
        if ((value === 1 || value === 2) && BORDER_LINE.test(line)) continue;
        errors.push(`${relative(process.cwd(), file)}:${index + 1}  ${match[0]} is not a multiple of 8`);
      }
    });
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`\n✖ ${errors.length} px value(s) off the 8px grid`);
  process.exit(1);
}
console.log("✓ All px values are on the 8px grid");
