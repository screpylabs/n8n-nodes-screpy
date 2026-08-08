import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { comparisonDescription } from './resources/comparison';
import { crawlDescription } from './resources/crawl';
import { crawlDataDescription } from './resources/crawlData';
import { healthDescription } from './resources/health';
import { projectDescription } from './resources/project';

export class Screpy implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Screpy',
		name: 'screpy',
		icon: {
			light: 'file:../../icons/screpy.svg',
			dark: 'file:../../icons/screpy.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Automate Screpy SEO projects, crawls, reports, and website health data',
		defaults: {
			name: 'Screpy',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'screpyApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.screpy.com/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Comparison', value: 'comparison' },
					{ name: 'Crawl', value: 'crawl' },
					{ name: 'Crawl Data', value: 'crawlData' },
					{ name: 'Health', value: 'health' },
					{ name: 'Project', value: 'project' },
				],
				default: 'project',
			},
			...accountDescription,
			...comparisonDescription,
			...crawlDescription,
			...crawlDataDescription,
			...healthDescription,
			...projectDescription,
		],
	};
}
