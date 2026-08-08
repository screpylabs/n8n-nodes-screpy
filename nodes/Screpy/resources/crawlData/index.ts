import type { INodeProperties } from 'n8n-workflow';
import {
	crawlUidField,
	listDataOutput,
	projectUidField,
	quickWinsOutput,
	singleDataOutput,
} from '../../shared/descriptions';
import { getImageSourcesDescription } from './getImageSources';
import { getImagesDescription } from './getImages';
import { getLinkSourcesDescription } from './getLinkSources';
import { getLinksDescription } from './getLinks';
import { getPageDescription } from './getPage';
import { getPagesDescription } from './getPages';
import { getQuickWinsDescription } from './getQuickWins';

const showOnlyForCrawlData = {
	resource: ['crawlData'],
};

export const crawlDataDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCrawlData,
		},
		options: [
			{
				name: 'Get Image Sources',
				value: 'getImageSources',
				action: 'Get image sources',
				description: 'Get pages that reference a selected image',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/images/sources',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get Images',
				value: 'getImages',
				action: 'Get images',
				description: 'Get unique images from a completed crawl',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/images',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get Link Sources',
				value: 'getLinkSources',
				action: 'Get link sources',
				description: 'Get source pages and anchors for a selected link destination',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/links/sources',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get Links',
				value: 'getLinks',
				action: 'Get links',
				description: 'Get unique link destinations from a completed crawl',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/links',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get On-Page Overview',
				value: 'getOnPageOverview',
				action: 'Get the on page overview',
				description: 'Get on-page summary, trends, groups, and coverage',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/on-page-overview',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Page',
				value: 'getPage',
				action: 'Get a page',
				description: 'Get the full record for an exact crawled page URL',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/pages/detail',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Pages',
				value: 'getPages',
				action: 'Get pages',
				description: 'Get pages from a completed crawl using structured filters',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/pages',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Get Quick Wins',
				value: 'getQuickWins',
				action: 'Get quick wins',
				description: 'Get prioritized search-performance opportunities for a project',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/crawls/{{$parameter.crawlUid}}/quick-wins',
					},
					output: quickWinsOutput,
				},
			},
		],
		default: 'getPages',
	},
	projectUidField({ show: showOnlyForCrawlData }),
	crawlUidField({ show: showOnlyForCrawlData }),
	...getImageSourcesDescription,
	...getImagesDescription,
	...getLinkSourcesDescription,
	...getLinksDescription,
	...getPageDescription,
	...getPagesDescription,
	...getQuickWinsDescription,
];
