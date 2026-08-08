import type { INodeProperties } from 'n8n-workflow';
import { projectUidField, singleDataOutput } from '../../shared/descriptions';

const showOnlyForHealth = {
	resource: ['health'],
};

export const healthDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForHealth,
		},
		options: [
			{
				name: 'Get Core Web Vitals',
				value: 'getCoreWebVitals',
				action: 'Get core web vitals',
				description: 'Get the latest Core Web Vitals measurements for a project',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/core-web-vitals',
					},
					output: singleDataOutput,
				},
			},
			{
				name: 'Get Uptime',
				value: 'getUptime',
				action: 'Get uptime summary',
				description: 'Get uptime status, percentage, response time, and recent checks',
				routing: {
					request: {
						method: 'GET',
						url: '=/projects/{{$parameter.projectUid}}/uptime',
					},
					output: singleDataOutput,
				},
			},
		],
		default: 'getCoreWebVitals',
	},
	projectUidField({ show: showOnlyForHealth }),
];
