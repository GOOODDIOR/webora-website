import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const run = (cmd) => {
  console.log(`[cf-build] > ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
};

if (!existsSync('node_modules/astro')) {
  try {
    run('npm ci --no-audit --no-fund');
  } catch {
    run('npm install --no-audit --no-fund');
  }
}

run('npm run build');
