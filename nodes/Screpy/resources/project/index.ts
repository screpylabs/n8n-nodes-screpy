import type { INodeProperties } from 'n8n-workflow';
import { deleteOutput, listDataOutput, singleDataOutput } from '../../shared/descriptions';
import { createDescription } from './create';
import { deleteDescription } from './delete';
import { getDescription } from './get';
import { getManyDescription } from './getMany';
import { updateDescription } from './update';

const showOnlyForProject = {
	resource: ['project'],
};

export const projectDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForProject,
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a project',
				description: 'Create a Screpy project for a website',
				routing: {
					request: {
						method: 'POST',
						url: '/projects',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a project',
				description: 'Permanently delete a project',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/projects/{{$parameter.projectUid}}',
					},
					output: deleteOutput,
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a project',
				description: 'Get a project overview and its current metrics',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many projects',
				description: 'Get projects available to the API key using cursor pagination',
				routing: {
					request: {
						method: 'GET',
						url: '/projects',
					},
					output: listDataOutput,
				},
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a project',
				description: 'Update project and crawler settings',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/projects/{{$parameter.projectUid}}',
					},
					output: singleDataOutput,
				},
			},
		],
		default: 'getMany',
	},
	...createDescription,
	...deleteDescription,
	...getDescription,
	...getManyDescription,
	...updateDescription,
];
