import type { INodeProperties } from 'n8n-workflow';
import { listDataOutput, projectUidField, singleDataOutput } from '../../shared/descriptions';
import { getManyDescription } from './getMany';
import { getStatusDescription } from './getStatus';
import { getSummaryDescription } from './getSummary';

const showOnlyForCrawl = {
	resource: ['crawl'],
};

export const crawlDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCrawl,
		},
		options: [
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many crawls',
				description: 'Get crawls for a project using cursor pagination',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get Status',
				value: 'getStatus',
				action: 'Get crawl status',
				description: 'Get the current state and progress of a crawl',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Summary',
				value: 'getSummary',
				action: 'Get crawl summary',
				description: 'Get health, issue, and content totals for a completed crawl',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/summary',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start a crawl',
				description: 'Start a new crawl using the project crawler settings',
				routing: {
					request: {
						method: 'POST',
						url: '=/projects/{{$parameter.projectUid}}/crawls',
					},
					output: singleDataOutput,
				},
			},
		],
		default: 'getMany',
	},
	projectUidField({ show: showOnlyForCrawl }),
	...getManyDescription,
	...getStatusDescription,
	...getSummaryDescription,
];
