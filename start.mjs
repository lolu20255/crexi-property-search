import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const run = (cmd, args) =>
  execFileSync(cmd, args, { cwd: root, stdio: 'inherit', shell: true });

// -- dependencies --
console.log('📦 Installing dependencies...');
run('npm', ['ci']);

// -- database --
console.log('🗄️  Pushing database schema...');
run('npm', ['exec', '--', 'drizzle-kit', 'push', '--config=apps/api/drizzle.config.ts']);
console.log('🌱 Seeding sample properties...');
run('npm', ['run', 'db:seed']);

// -- serve --
console.log('🚀 Starting dev server...');
run('npm', ['exec', '--', 'nx', 'serve', 'web']);
