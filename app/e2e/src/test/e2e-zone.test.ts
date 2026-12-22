import {expect} from 'chai';
import {BOOTSTRAP_E2E_BACKEND_PORT, BOOTSTRAP_E2E_MONGO_PORT} from './bootstrap-e2e-harness-constants.js';

describe('e2e zone', () => {
	it('keeps the dedicated ports off the human listen', () => {
		expect(BOOTSTRAP_E2E_BACKEND_PORT).to.equal(8102);
		expect(BOOTSTRAP_E2E_MONGO_PORT).to.equal(28021);
	});
});
