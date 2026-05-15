import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

const blockedPathPatterns = [/packages\/ui\/src\/components/i, /registry\/src/i];
const blockedKeywordPatterns = [
  /from\s+['"]@trendlink\/tokens['"]/i,
  /const\s+tokens\s*=\s*{/i,
  /#[0-9a-f]{3,8}\b/i
];

const blockedArtifactPatterns = [/\.stories\.(ts|tsx|js|jsx)$/i];
const allowedStory = /apps\/storybook\/src\/empty\.stories\.tsx$/i;
const excludedFiles = new Set(['docs/design/trendlink-design-system.html']);

function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (
      entry.name === '.git' ||
      entry.name === 'node_modules' ||
      entry.name === 'dist' ||
      entry.name === '.next' ||
      entry.name === 'storybook-static' ||
      entry.name === '.turbo'
    ) {
      continue;
    }
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    validateFile(fullPath);
  }
}

const errors = [];

function validateFile(file) {
  const relative = file.slice(root.length + 1).replaceAll('\\', '/');
  const normalized = relative.toLowerCase();

  if (excludedFiles.has(normalized)) {
    return;
  }

  if (blockedPathPatterns.some((pattern) => pattern.test(normalized))) {
    errors.push(`Blocked path in Phase 0: ${relative}`);
  }

  if (blockedArtifactPatterns.some((pattern) => pattern.test(normalized)) && !allowedStory.test(normalized)) {
    errors.push(`Blocked story artifact in Phase 0: ${relative}`);
  }

  const isText = !/\.(png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf)$/.test(normalized);
  if (!isText) return;

  const content = readFileSync(file, 'utf8');
  for (const pattern of blockedKeywordPatterns) {
    if (pattern.test(content)) {
      errors.push(`Blocked keyword pattern ${pattern} matched in: ${relative}`);
    }
  }
}

walk(root);

if (errors.length > 0) {
  console.error('Phase 0 guard failed:');
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log('Phase 0 guard passed.');
