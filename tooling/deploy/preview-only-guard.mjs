import { readFileSync } from 'node:fs';

const portal = readFileSync('tooling/deploy/netlify/portal.toml', 'utf8');
const storybook = readFileSync('tooling/deploy/netlify/storybook.toml', 'utf8');

for (const [name, content] of [
  ['portal', portal],
  ['storybook', storybook]
]) {
  if (!content.includes('environment = "preview"')) {
    throw new Error(`${name} deployment is not restricted to preview.`);
  }
  if (content.toLowerCase().includes('production')) {
    throw new Error(`${name} deployment config must not define production deployment in Phase 0.`);
  }
}

console.log('Preview-only deployment guard passed.');
