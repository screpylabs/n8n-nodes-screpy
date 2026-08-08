import type { INodeProperties } from 'n8n-workflow';
import { cursorPaginationFields } from '../../shared/descriptions';

const showOnlyForGetMany = {
	resource: ['crawl'],
	operation: ['getMany'],
};

export const getManyDescription: INodeProperties[] = cursorPaginationFields({
	show: showOnlyForGetMany,
});
