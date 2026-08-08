import type { INodeProperties, INodePropertyOptions, NodeParameterValue } from 'n8n-workflow';
import { cursorPaginationFields } from '../../shared/descriptions';

const showOnlyForGetQuickWins = {
	resource: ['crawlData'],
	operation: ['getQuickWins'],
};

function rangeField(
	types: string[],
	options: INodePropertyOptions[],
	defaultValue: NodeParameterValue,
): INodeProperties {
	return {
		displayName: 'Range',
		name: 'range',
		type: 'options',
		options,
		default: defaultValue,
		description: 'Search performance date range',
		displayOptions: {
			show: {
				...showOnlyForGetQuickWins,
				quickWinType: types,
			},
		},
		routing: {
			send: { type: 'query', property: 'range' },
		},
	};
}

const sevenDayOption = { name: '7 Days', value: '7d' };
const twentyEightDayOption = { name: '28 Days', value: '28d' };
const thirtyDayOption = { name: '30 Days', value: '30d' };
const threeMonthOption = { name: '3 Months', value: '3m' };

export const getQuickWinsDescription: INodeProperties[] = [
	{
		displayName: 'Quick Win Type',
		name: 'quickWinType',
		type: 'options',
		options: [
			{ name: 'Cannibalization Risks', value: 'cannibalizationRisks' },
			{ name: 'Content Decay', value: 'contentDecay' },
			{ name: 'CTR Opportunities', value: 'ctrOpportunities' },
			{ name: 'Falling Pages', value: 'fallingPages' },
			{ name: 'Falling Queries', value: 'fallingQueries' },
			{ name: 'Lost Queries', value: 'lostQueries' },
			{ name: 'New Content Opportunities', value: 'newContentOpportunities' },
			{ name: 'New Visibility Opportunities', value: 'newVisibilityOpportunities' },
			{ name: 'Rising Pages', value: 'risingPages' },
			{ name: 'Rising Queries', value: 'risingQueries' },
			{ name: 'Second Page Keywords', value: 'secondPageKeywords' },
			{ name: 'Striking Distance Pages', value: 'strikingDistancePages' },
			{ name: 'Visibility Growth, Clicks Flat', value: 'visibilityGrowthClicksFlat' },
		],
		default: 'strikingDistancePages',
		description: 'Opportunity category to return',
		displayOptions: { show: showOnlyForGetQuickWins },
		routing: {
			send: { type: 'query', property: 'type' },
		},
	},
	rangeField(
		['ctrOpportunities', 'newContentOpportunities', 'secondPageKeywords', 'strikingDistancePages'],
		[sevenDayOption, twentyEightDayOption, threeMonthOption, { name: '6 Months', value: '6m' }],
		'3m',
	),
	rangeField(
		['fallingPages', 'fallingQueries', 'lostQueries', 'risingPages', 'risingQueries'],
		[sevenDayOption, twentyEightDayOption, threeMonthOption],
		'28d',
	),
	rangeField(
		['newVisibilityOpportunities', 'visibilityGrowthClicksFlat'],
		[sevenDayOption, thirtyDayOption, threeMonthOption],
		'30d',
	),
	rangeField(['cannibalizationRisks'], [sevenDayOption, thirtyDayOption, threeMonthOption], '3m'),
	rangeField(
		['contentDecay'],
		[
			{ name: '90 Days', value: '90d' },
			{ name: '180 Days', value: '180d' },
			{ name: '365 Days', value: '365d' },
		],
		'90d',
	),
	...cursorPaginationFields({ show: showOnlyForGetQuickWins }),
];
