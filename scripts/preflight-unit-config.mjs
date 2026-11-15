import {spawnSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project = join(dirname(fileURLToPath(import.meta.url)), '..');
const probe = spawnSync('bash', [
	'-c',
	'source "$1" && ensure_service "$2" && printf %s "$SERVICE_DIR"',
	'use-service',
	join(project, 'scripts/use-service.sh'),
	project,
], {encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit']});
if (probe.status !== 0) {
	process.exit(probe.status ?? 1);
}
process.env.PROJECT_ROOT = project;
const target = join(probe.stdout.trim(), 'scripts/preflight-unit-config.mjs');
const result = spawnSync(process.execPath, [target, ...process.argv.slice(2)], {
	stdio: 'inherit',
	env: process.env,
});
process.exit(result.status ?? 1);
