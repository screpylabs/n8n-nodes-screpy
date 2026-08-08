import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCompareProjects = {
	resource: ['comparison'],
	operation: ['compareProjects'],
};

export const compareProjectsDescription: INodeProperties[] = [
	{
		displayName: 'Projects',
		name: 'projectUids',
		type: 'fixedCollection',
		typeOptions: {
			multipleValues: true,
			multipleValueButtonText: 'Add Project',
			minValue: 2,
			maxValue: 5,
		},
		default: {},
		required: true,
		description: 'Between two and five distinct projects to compare',
		displayOptions: { show: showOnlyForCompareProjects },
		options: [
			{
				displayName: 'Project',
				name: 'values',
				values: [
					{
						displayName: 'Project UID',
						name: 'projectUid',
						type: 'string',
						default: '',
						required: true,
						placeholder: 'a1b2c3d4e5',
					},
				],
			},
		],
	},
	{
		displayName: 'Crawl Selections',
		name: 'crawlSelections',
		type: 'fixedCollection',
		typeOptions: {
			multipleValues: true,
			multipleValueButtonText: 'Add Crawl Selection',
			maxValue: 5,
		},
		default: {},
		description:
			'Optional completed crawl to use for a project. Projects without a selection use their latest completed crawl.',
		displayOptions: { show: showOnlyForCompareProjects },
		options: [
			{
				displayName: 'Crawl Selection',
				name: 'values',
				values: [
					{
						displayName: 'Project UID',
						name: 'projectUid',
						type: 'string',
						default: '',
						required: true,
						placeholder: 'a1b2c3d4e5',
					},
					{
						displayName: 'Crawl UID',
						name: 'crawlUid',
						type: 'string',
						default: '',
						required: true,
						placeholder: 'a1b2c3d4e5f6a7b8',
					},
				],
			},
		],
	},
];
