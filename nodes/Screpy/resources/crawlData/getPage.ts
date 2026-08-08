import type { INodeProperties } from 'n8n-workflow';

const showOnlyForGetPage = {
	resource: ['crawlData'],
	operation: ['getPage'],
};

export const getPageDescription: INodeProperties[] = [
	{
		displayName: 'Page URL',
		name: 'pageUrl',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'https://example.com/page',
		description: 'Exact HTTP or HTTPS page URL from the selected crawl',
		displayOptions: { show: showOnlyForGetPage },
		routing: {
			send: { type: 'query', property: 'url' },
		},
	},
];
