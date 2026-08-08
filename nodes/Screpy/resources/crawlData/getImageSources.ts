import type { INodeProperties } from 'n8n-workflow';
import { cursorPaginationFields } from '../../shared/descriptions';

const showOnlyForGetImageSources = {
	resource: ['crawlData'],
	operation: ['getImageSources'],
};

export const getImageSourcesDescription: INodeProperties[] = [
	{
		displayName: 'Image URL',
		name: 'imageUrl',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'https://example.com/images/hero.jpg',
		description: 'Exact HTTP or HTTPS image URL',
		displayOptions: { show: showOnlyForGetImageSources },
		routing: {
			send: { type: 'query', property: 'image_url' },
		},
	},
	...cursorPaginationFields({ show: showOnlyForGetImageSources }),
];
