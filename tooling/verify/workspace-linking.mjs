import { existsSync, readFileSync } from 'node:fs';

const requiredWorkspaceFiles = [
  'pnpm-workspace.yaml',
  'apps/portal/package.json',
  'apps/storybook/package.json',
  'packages/ui/package.json',
  'packages/tokens/package.json',
  'packages/utils/package.json',
  'packages/icons/package.json',
  'packages/tailwind/package.json',
  'packages/eslint-config/package.json',
  'packages/tsconfig/package.json'
];

for (const file of requiredWorkspaceFiles) {
  if (!existsSync(file)) {
    throw new Error(`Missing required workspace artifact: ${file}`);
  }
}

const workspace = readFileSync('pnpm-workspace.yaml', 'utf8');
if (!workspace.includes('apps/*') || !workspace.includes('packages/*')) {
  throw new Error('Workspace linking rules are incomplete.');
}

console.log('Workspace linking verification passed.');
