import type { INodeProperties } from 'n8n-workflow';
import {
	crawlFilterField,
	cursorPaginationFields,
	pageFilterFields,
} from '../../shared/descriptions';

const showOnlyForGetPages = {
	resource: ['crawlData'],
	operation: ['getPages'],
};

export const getPagesDescription: INodeProperties[] = [
	crawlFilterField({ show: showOnlyForGetPages }, pageFilterFields),
	...cursorPaginationFields({ show: showOnlyForGetPages }),
];
