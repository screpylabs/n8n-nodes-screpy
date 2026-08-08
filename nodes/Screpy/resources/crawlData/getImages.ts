import type { INodeProperties } from 'n8n-workflow';
import {
	crawlFilterField,
	cursorPaginationFields,
	imageFilterFields,
} from '../../shared/descriptions';

const showOnlyForGetImages = {
	resource: ['crawlData'],
	operation: ['getImages'],
};

export const getImagesDescription: INodeProperties[] = [
	crawlFilterField({ show: showOnlyForGetImages }, imageFilterFields),
	...cursorPaginationFields({ show: showOnlyForGetImages }),
];
