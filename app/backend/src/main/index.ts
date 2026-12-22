import {HttpServer} from '@nu-art/http-server';
import {ModuleBE_BackupScheduler} from '@nu-art/backup-backend';
import {Storm} from '@nu-art/storm-core';
import {Environment} from './config.js';
import {Module} from '@nu-art/ts-common';
import {ModuleBE_Auth} from '@nu-art/google-services-backend/index';
import {ModuleBE_AuthGate, ModulePackBE_Accounts} from '@nu-art/user-account-backend';
import {type Config_IdpClient, ModuleBE_IdpClient, ModulePack_IdpClient} from '@nu-art/idp-client/backend';
import {ModuleBE_AppModule} from './modules/ModuleBE_AppModule.js';
import {Slack_ServerApiError} from '@nu-art/slack-backend/index';
import {ModulePackBE_FocusedObject} from '@nu-art/ts-focused-object-backend/index';
import {bindIdpAccount} from './idp-account.js';

// node mode: the process is a long-running HTTP server. Locally it serves HTTPS on
// basePort; in a container PORT is provided and TLS is terminated upstream, so SSL is left off.

function idpClientConfig(): Config_IdpClient {
	const idpBaseUrl = process.env.IDP_BASE_URL?.trim() || 'https://api.stg.idp.nu-art-software.com';
	const serviceId = process.env.IDP_SERVICE_ID?.trim() || 'replace-idp-service-id';
	const identityToken = process.env.IDP_IDENTITY_TOKEN?.trim();
	if (!identityToken)
		return {idpBaseUrl, serviceId};

	return {
		idpBaseUrl,
		serviceId,
		getIdentityToken: async () => identityToken,
	};
}

HttpServer.getDefault().mergeRuntimeConfig({
	port: Number(process.env.PORT || process.env.BACKEND_PORT) || 8002,
	bodyParserLimit: '32mb',
	cors: {
		headers: ['authorization', 'tab-id', 'device-id'],
		responseHeaders: ['x-auth-token'],
	},
	ssl: process.env.PORT ? undefined : {
		key: '../../.config/.ssl/localhost.key',
		cert: '../../.config/.ssl/localhost.crt',
	},
});

const modules: Module[] = [
	ModuleBE_Auth,
	Slack_ServerApiError,
	ModuleBE_AppModule,
];

ModuleBE_BackupScheduler.setDefaultConfig({memory: '1GB'});
ModuleBE_AuthGate.setDefaultConfig({canRegister: false});
ModuleBE_IdpClient.setDefaultConfig(idpClientConfig());

HttpServer.getDefault().addApiMiddleware(
	() => true,
	ModuleBE_IdpClient.Middleware,
	bindIdpAccount,
);

const stormConfig = {
	envKey: Environment.envKey,
	pathToDefaultConfig: '/_config/default',
	pathToEnvOverrideConfig: Environment.envKey === 'local' ? Environment.pathToEnvOverrideConfig : '/_config/app',
};

new Storm(stormConfig)
	.addModulePack(ModulePackBE_Accounts)
	.addModulePack(ModulePack_IdpClient)
	.addModulePack(ModulePackBE_FocusedObject)
	.addModulePack(modules)
	.build();
