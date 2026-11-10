import {spawnSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project = join(dirname(fileURLToPath(import.meta.url)), '..');
process.env.PROJECT_ROOT = project;
const target = join(project, 'service/scripts/preflight-unit-config.mjs');
const result = spawnSync(process.execPath, [target, ...process.argv.slice(2)], {
	stdio: 'inherit',
	env: process.env,
});
process.exit(result.status ?? 1);
