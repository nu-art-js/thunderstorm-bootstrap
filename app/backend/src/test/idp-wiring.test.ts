import assert from 'node:assert/strict';
import {ApiDef_IdpClient} from '@nu-art/idp-client/backend';
import {OpenApis} from '../main/auth-open-apis.js';

describe('IdP host wiring', () => {
	it('opens only the IdP exchange', () => {
		assert.deepEqual(OpenApis, [ApiDef_IdpClient.exchange]);
		assert.equal(ApiDef_IdpClient.exchange.path, '/v1/idp-client/exchange');
	});
});
