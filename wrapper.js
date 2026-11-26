import { spawnSync } from 'child_process';

const args = process.argv.slice(2);
const result = spawnSync('C:\\Users\\Claudin\\.bun\\bin\\bun.exe', args, {
  stdio: 'inherit'
});

process.exit(result.status ?? 0);
