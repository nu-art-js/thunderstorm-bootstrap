import {JwtTools} from '@nu-art/ts-common';
import {ModuleFE_Session} from '@nu-art/user-account-frontend';

type IdpSessionClaims = {
	account?: {_id: string; email: string};
	accountId?: string;
};

export function installIdpSessionDecoder(): void {
	ModuleFE_Session.sessionDecoder = async (sessionAsString: string) => {
		const claims = await JwtTools.decode<IdpSessionClaims>(sessionAsString);
		if (claims.account?._id)
			return claims;

		const accountId = claims.accountId ?? '';
		return {...claims, account: {_id: accountId, email: accountId}};
	};
}
