import {ApiDef_IdpClient} from '@nu-art/idp-client/backend';
import type {ApiDef} from '@nu-art/api-types';

export const OpenApis: ApiDef<any>[] = [
	ApiDef_IdpClient.exchange,
];
