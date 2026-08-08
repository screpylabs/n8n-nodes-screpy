import type { INodeProperties } from 'n8n-workflow';
import { singleDataOutput } from '../../shared/descriptions';

const showOnlyForAccount = {
	resource: ['account'],
};

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForAccount,
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get account details',
				description: 'Get the current plan, project count, and feature access',
				routing: {
					request: {
						method: 'GET',
						url: '/account',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Usage',
				value: 'getUsage',
				action: 'Get account usage',
				description: 'Get current plan limits, usage, and remaining allowances',
				routing: {
					request: {
						method: 'GET',
						url: '/account/usage',
					},
					output: singleDataOutput,
				},
			},
		],
		default: 'get',
	},
];
