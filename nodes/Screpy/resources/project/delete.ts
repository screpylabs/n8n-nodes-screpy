import type { INodeProperties } from 'n8n-workflow';
import { projectUidField } from '../../shared/descriptions';

export const deleteDescription: INodeProperties[] = [
	projectUidField({
		show: {
			resource: ['project'],
			operation: ['delete'],
		},
	}),
];
