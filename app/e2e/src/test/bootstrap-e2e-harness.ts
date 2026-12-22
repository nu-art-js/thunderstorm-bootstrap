/*
 * @app/e2e - Bootstrap E2E harness config
 * Copyright (C) 2026 Adam van der Kruk aka TacB0sS
 * Licensed under the Apache License, Version 2.0
 */

import {E2EHarness, type E2EHarnessConfig} from '@nu-art/e2e-harness';
import {BOOTSTRAP_E2E_BACKEND_PORT, BOOTSTRAP_E2E_MONGO_PORT, bootstrapE2EBackendOrigin} from './bootstrap-e2e-harness-constants.js';
import {assertDockerRunning, startBootstrapE2EStack} from './bootstrap-e2e-stack.js';

export {BOOTSTRAP_E2E_BACKEND_PORT, bootstrapE2EBackendOrigin};

const bootstrapE2EConfig: E2EHarnessConfig = {
	backendPackage: '@app/backend',
	healthUrl: `${bootstrapE2EBackendOrigin}/`,
	reuseExistingStack: false,
	startup: {
		applyEnv: () => {
			process.env.NODE_TLS_REJECT_UNAUTHORIZED ??= '0';
			process.env.BACKEND_PORT ??= String(BOOTSTRAP_E2E_BACKEND_PORT);
			process.env.MONGODB_EMULATOR_HOST ??= `localhost:${BOOTSTRAP_E2E_MONGO_PORT}`;
		},
		startStack: startBootstrapE2EStack,
	},
};

let activeHarness: Awaited<ReturnType<typeof E2EHarness.ensure>> | undefined;

export async function ensureBootstrapE2EStack(): Promise<void> {
	assertDockerRunning();
	activeHarness = await E2EHarness.ensure(bootstrapE2EConfig);
}

export async function teardownBootstrapE2EStack(): Promise<void> {
	await activeHarness?.teardown();
	activeHarness = undefined;
}
