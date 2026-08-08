import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCompareCrawls = {
	resource: ['comparison'],
	operation: ['compareCrawls'],
};

export const compareCrawlsDescription: INodeProperties[] = [
	{
		displayName: 'First Project UID',
		name: 'firstProjectUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'a1b2c3d4e5',
		description: 'Project that owns the first crawl',
		displayOptions: { show: showOnlyForCompareCrawls },
	},
	{
		displayName: 'First Crawl UID',
		name: 'firstCrawlUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'a1b2c3d4e5f6a7b8',
		description: 'First completed crawl to compare',
		displayOptions: { show: showOnlyForCompareCrawls },
	},
	{
		displayName: 'Second Project UID',
		name: 'secondProjectUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'a1b2c3d4e5',
		description: 'Project that owns the second crawl',
		displayOptions: { show: showOnlyForCompareCrawls },
	},
	{
		displayName: 'Second Crawl UID',
		name: 'secondCrawlUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'c1d2e3f4a5b6c7d8',
		description: 'Second completed crawl to compare',
		displayOptions: { show: showOnlyForCompareCrawls },
	},
];
