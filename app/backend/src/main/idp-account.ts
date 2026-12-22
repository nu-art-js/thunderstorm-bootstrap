/*
 * @app/backend - Read the account id from a token the IdP middleware already accepted.
 */

import {HeaderKey_Authorization} from '@nu-art/api-types';
import {HeaderKey} from '@nu-art/http-server';
import {MemKey_AccountId} from '@nu-art/user-account-backend';
import {DatabaseDef_Account} from '@nu-art/user-account-shared';

const Authorization = new HeaderKey(HeaderKey_Authorization);

type IdpClaims = {
	accountId?: string;
};

export async function bindIdpAccount(): Promise<void> {
	const token = Authorization.get().trim().replace(/^bearer\s+/i, '');
	const encodedPayload = token.split('.')[1];
	if (!encodedPayload)
		return;

	const claims = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString()) as IdpClaims;
	if (claims.accountId)
		MemKey_AccountId.set(claims.accountId as DatabaseDef_Account['id']);
}
