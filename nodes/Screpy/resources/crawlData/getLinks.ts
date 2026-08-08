import type { INodeProperties } from 'n8n-workflow';
import {
	crawlFilterField,
	cursorPaginationFields,
	linkFilterFields,
} from '../../shared/descriptions';

const showOnlyForGetLinks = {
	resource: ['crawlData'],
	operation: ['getLinks'],
};

export const getLinksDescription: INodeProperties[] = [
	crawlFilterField({ show: showOnlyForGetLinks }, linkFilterFields),
	...cursorPaginationFields({ show: showOnlyForGetLinks }),
];
