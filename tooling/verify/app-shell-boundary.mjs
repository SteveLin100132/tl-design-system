import { readFileSync } from 'node:fs';

const checks = [
  {
    file: 'apps/portal/app/page.tsx',
    required: 'Phase 0 skeleton landing page.'
  },
  {
    file: 'apps/portal/app/docs/page.tsx',
    required: 'intentionally empty in Phase 0'
  },
  {
    file: 'apps/storybook/src/empty.stories.tsx',
    required: 'Storybook placeholder only'
  }
];

for (const item of checks) {
  const content = readFileSync(item.file, 'utf8');
  if (!content.includes(item.required)) {
    throw new Error(`App shell boundary check failed: ${item.file}`);
  }
}

console.log('App shell boundary checks passed.');
