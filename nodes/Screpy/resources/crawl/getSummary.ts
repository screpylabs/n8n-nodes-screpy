import type { INodeProperties } from 'n8n-workflow';
import { crawlUidField } from '../../shared/descriptions';

const showOnlyForGetSummary = {
	resource: ['crawl'],
	operation: ['getSummary'],
};

export const getSummaryDescription: INodeProperties[] = [
	crawlUidField({ show: showOnlyForGetSummary }),
];
