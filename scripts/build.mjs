// Etapa 2 (Build): "compila" src/ a dist/ y sella el build con el commit.
// En un proyecto real acá iría tsc/vite/webpack/docker build.
import { cpSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('src', 'dist', { recursive: true });
writeFileSync(
  'dist/version.json',
  JSON.stringify({ sha: process.env.GITHUB_SHA ?? 'local', builtAt: new Date().toISOString() }, null, 2),
);
console.log('Build OK -> dist/');
