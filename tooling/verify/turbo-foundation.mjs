import { readFileSync } from 'node:fs';

const turbo = JSON.parse(readFileSync('turbo.json', 'utf8'));
const tasks = turbo.tasks ?? {};

for (const required of ['build', 'lint', 'typecheck', 'dev']) {
  if (!tasks[required]) {
    throw new Error(`Missing turbo task: ${required}`);
  }
}

if (!Array.isArray(tasks.build.dependsOn) || !tasks.build.dependsOn.includes('^build')) {
  throw new Error('Turbo build task must depend on ^build for workspace graph consistency.');
}

if (tasks.dev.cache !== false || tasks.dev.persistent !== true) {
  throw new Error('Turbo dev task must disable cache and be persistent.');
}

console.log('Turbo foundation verification passed.');
