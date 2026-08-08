import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ScrepyApi implements ICredentialType {
	name = 'screpyApi';

	displayName = 'Screpy API';

	icon: Icon = {
		light: 'file:../icons/screpy.svg',
		dark: 'file:../icons/screpy.dark.svg',
	};

	documentationUrl = 'https://docs.screpy.com/docs/api/authentication';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Create a REST API key in Screpy under Settings > Connected Apps. Read and write access is required for mutating operations.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.screpy.com/v1',
			url: '/account',
			method: 'GET',
		},
	};
}
