import type { INodeProperties } from 'n8n-workflow';
import { crawlUidField } from '../../shared/descriptions';

const showOnlyForGetStatus = {
	resource: ['crawl'],
	operation: ['getStatus'],
};

export const getStatusDescription: INodeProperties[] = [
	crawlUidField({ show: showOnlyForGetStatus }),
];
