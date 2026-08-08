import type { INodeProperties } from 'n8n-workflow';
import { cursorPaginationFields } from '../../shared/descriptions';

const showOnlyForGetLinkSources = {
	resource: ['crawlData'],
	operation: ['getLinkSources'],
};

export const getLinkSourcesDescription: INodeProperties[] = [
	{
		displayName: 'Destination URL',
		name: 'destinationUrl',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'https://example.com/target-page',
		description: 'Exact HTTP or HTTPS link destination URL',
		displayOptions: { show: showOnlyForGetLinkSources },
		routing: {
			send: { type: 'query', property: 'destination_url' },
		},
	},
	...cursorPaginationFields({ show: showOnlyForGetLinkSources }),
];
