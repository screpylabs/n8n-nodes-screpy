import type { INodeProperties } from 'n8n-workflow';
import { cursorPaginationFields } from '../../shared/descriptions';

export const getManyDescription: INodeProperties[] = cursorPaginationFields({
	show: {
		resource: ['project'],
		operation: ['getMany'],
	},
});
