import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];
const scanRoots = ["apps", "packages"];

const excludedPaths = [
  "docs/design/trendlink-design-system.html",
  "apps/storybook/storybook-static/",
  "node_modules/",
  ".git/",
  ".next/",
  "packages/tokens/src/raw/",
  "packages/tokens/src/semantic/",
  "packages/tokens/src/tokens.json",
  "packages/tokens/tests/",
  "packages/tokens/dist/",
];

const hardcodedDesignValuePattern = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i;

function shouldSkip(path) {
  const normalized = path.replaceAll("\\", "/");
  return excludedPaths.some((prefix) => normalized.includes(prefix));
}

function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (shouldSkip(fullPath)) {
      continue;
    }
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    const normalized = fullPath.replaceAll("\\", "/");
    if (!/\.(ts|tsx|js|jsx|mjs|cjs|json|md|yml|yaml|css)$/.test(normalized)) {
      continue;
    }

    const content = readFileSync(fullPath, "utf8");
    if (hardcodedDesignValuePattern.test(content)) {
      errors.push(`Potential hardcoded design value found in ${normalized.slice(root.length + 1)}`);
    }
  }
}

for (const scanRoot of scanRoots) {
  walk(join(root, scanRoot));
}

const tailwindConfig = readFileSync("packages/tailwind/tailwind.config.ts", "utf8");
if (!tailwindConfig.includes("Token-ready extension point")) {
  errors.push("Tailwind config must preserve token-ready extension point comment.");
}

const tokensPackage = readFileSync("packages/tokens/package.json", "utf8");
if (!tokensPackage.includes("./variables.css") || !tokensPackage.includes("./tailwind")) {
  errors.push("Tokens package exports must include variables.css and tailwind entrypoints.");
}

if (errors.length > 0) {
  console.error("Design compliance check failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Design compliance check passed.");
