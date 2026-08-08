import type { INodeProperties } from 'n8n-workflow';
import { singleDataOutput } from '../../shared/descriptions';
import { buildCrawlComparisonBody, buildProjectComparisonBody } from '../../shared/transport';
import { compareCrawlsDescription } from './compareCrawls';
import { compareProjectsDescription } from './compareProjects';

const showOnlyForComparison = {
	resource: ['comparison'],
};

export const comparisonDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForComparison,
		},
		options: [
			{
				name: 'Compare Crawls',
				value: 'compareCrawls',
				action: 'Compare two crawls',
				description: 'Compare two completed crawls and return metric deltas',
				routing: {
					request: {
						method: 'POST',
						url: '/comparisons/crawls',
					},
					send: {
						preSend: [buildCrawlComparisonBody],
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Compare Projects',
				value: 'compareProjects',
				action: 'Compare projects',
				description: 'Compare between two and five projects using completed crawls',
				routing: {
					request: {
						method: 'POST',
						url: '/comparisons/projects',
					},
					send: {
						preSend: [buildProjectComparisonBody],
					},
					output: singleDataOutput,
				},
			},
		],
		default: 'compareCrawls',
	},
	...compareCrawlsDescription,
	...compareProjectsDescription,
];
