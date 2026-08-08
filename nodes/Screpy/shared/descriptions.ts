import type {
	IDisplayOptions,
	INodeProperties,
	INodePropertyOptions,
	INodeRequestOutput,
} from 'n8n-workflow';
import { addCrawlFilters, extractQuickWins } from './transport';

type FieldOption = Pick<INodePropertyOptions, 'name' | 'value'>;

export const singleDataOutput: INodeRequestOutput = {
	postReceive: [
		{
			type: 'set',
			properties: {
				value: '={{ $response.body.data === null ? { "data": null } : $response.body.data }}',
			},
		},
	],
};

export const listDataOutput: INodeRequestOutput = {
	postReceive: [
		{
			type: 'rootProperty',
			properties: {
				property: 'data',
			},
		},
	],
};

export const deleteOutput: INodeRequestOutput = {
	postReceive: [
		{
			type: 'set',
			properties: {
				value: '={{ { "success": true } }}',
			},
		},
	],
};

export const quickWinsOutput: INodeRequestOutput = {
	postReceive: [extractQuickWins],
};

export function projectUidField(displayOptions: IDisplayOptions): INodeProperties {
	return {
		displayName: 'Project UID',
		name: 'projectUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'a1b2c3d4e5',
		description: 'Unique 10-character identifier of the Screpy project',
		displayOptions,
	};
}

export function crawlUidField(displayOptions: IDisplayOptions): INodeProperties {
	return {
		displayName: 'Crawl UID',
		name: 'crawlUid',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'a1b2c3d4e5f6a7b8',
		description: 'Unique 16-character identifier of the Screpy crawl',
		displayOptions,
	};
}

export function cursorPaginationFields(displayOptions: IDisplayOptions): INodeProperties[] {
	return [
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			default: false,
			description: 'Whether to return all results or only up to a given limit',
			displayOptions,
			routing: {
				send: {
					paginate: '={{ $value }}',
					type: 'query',
					property: 'limit',
					value: '100',
				},
				operations: {
					pagination: {
						type: 'generic',
						properties: {
							continue: '={{ !!$response.body.meta?.next_cursor }}',
							request: {
								qs: {
									cursor: '={{ $response.body.meta.next_cursor }}',
								},
							},
						},
					},
				},
			},
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			typeOptions: {
				minValue: 1,
				maxValue: 100,
			},
			default: 50,
			description: 'Max number of results to return',
			displayOptions: {
				...displayOptions,
				show: {
					...displayOptions.show,
					returnAll: [false],
				},
			},
			routing: {
				send: {
					type: 'query',
					property: 'limit',
				},
				output: {
					maxResults: '={{ $value }}',
				},
			},
		},
		{
			displayName: 'Starting Cursor',
			name: 'cursor',
			type: 'string',
			default: '',
			description:
				'Optional opaque cursor from an earlier response. Leave empty to start from the beginning.',
			displayOptions,
			routing: {
				send: {
					type: 'query',
					property: 'cursor',
					value: '={{ $value || undefined }}',
				},
			},
		},
	];
}

const filterOperators: FieldOption[] = [
	{ name: 'Contains', value: 'contains' },
	{ name: 'Equals', value: 'eq' },
	{ name: 'Greater Than', value: 'gt' },
	{ name: 'Greater Than or Equal', value: 'gte' },
	{ name: 'In', value: 'in' },
	{ name: 'Is Null', value: 'is_null' },
	{ name: 'Less Than', value: 'lt' },
	{ name: 'Less Than or Equal', value: 'lte' },
	{ name: 'Not Equal', value: 'neq' },
];

export const pageFilterFields: FieldOption[] = [
	{ name: 'Canonical', value: 'canonical' },
	{ name: 'Canonical Matches Final URL', value: 'canonical_matches_final_url' },
	{ name: 'Canonical Present', value: 'canonical_present' },
	{ name: 'Content Ratio', value: 'content_ratio' },
	{ name: 'Content Type', value: 'content_type' },
	{ name: 'Depth', value: 'depth' },
	{ name: 'Description', value: 'description' },
	{ name: 'Description Length', value: 'description_length' },
	{ name: 'Domain', value: 'domain' },
	{ name: 'External Links Count', value: 'external_links_count' },
	{ name: 'Fetched At', value: 'fetched_at' },
	{ name: 'Final URL', value: 'final_url' },
	{ name: 'H1', value: 'h1' },
	{ name: 'H1 Count', value: 'h1_count' },
	{ name: 'H2 Count', value: 'h2_count' },
	{ name: 'Internal Links Count', value: 'internal_links_count' },
	{ name: 'JSON-LD Count', value: 'json_ld_count' },
	{ name: 'Missing Alt Images Count', value: 'missing_alt_images_count' },
	{ name: 'OG Required Tags Present', value: 'og_required_tags_present' },
	{ name: 'Response Bytes', value: 'response_bytes' },
	{ name: 'Response Time (Ms)', value: 'response_time_ms' },
	{ name: 'Status Code', value: 'status_code' },
	{ name: 'Title', value: 'title' },
	{ name: 'Title Length', value: 'title_length' },
	{ name: 'Total Images Count', value: 'total_images_count' },
	{ name: 'Total Links Count', value: 'total_links_count' },
	{ name: 'Twitter Card Present', value: 'twitter_card_present' },
	{ name: 'URL', value: 'url' },
	{ name: 'Words Count', value: 'words_count' },
];

export const linkFilterFields: FieldOption[] = [
	{ name: 'Anchor Text', value: 'anchor_text' },
	{ name: 'Destination URL', value: 'destination_url' },
	{ name: 'Fetch Status Code', value: 'fetch_status_code' },
	{ name: 'Is External', value: 'is_external' },
	{ name: 'Is Nofollow', value: 'is_nofollow' },
	{ name: 'Source URL', value: 'source_url' },
	{ name: 'Target Blank', value: 'target_blank' },
	{ name: 'Target Domain', value: 'target_domain' },
];

export const imageFilterFields: FieldOption[] = [
	{ name: 'Alt Text', value: 'alt' },
	{ name: 'Fetch Status Code', value: 'fetch_status_code' },
	{ name: 'Has Srcset', value: 'has_srcset' },
	{ name: 'Height', value: 'height' },
	{ name: 'Image URL', value: 'image_url' },
	{ name: 'Is Data URI', value: 'is_data_uri' },
	{ name: 'Is External', value: 'is_external' },
	{ name: 'Is SVG', value: 'is_svg' },
	{ name: 'Source URL', value: 'source_url' },
	{ name: 'Width', value: 'width' },
];

export function crawlFilterField(
	displayOptions: IDisplayOptions,
	fields: FieldOption[],
): INodeProperties {
	return {
		displayName: 'Filters',
		name: 'filters',
		type: 'fixedCollection',
		typeOptions: {
			multipleValues: true,
			multipleValueButtonText: 'Add Filter',
			maxValue: 20,
		},
		default: {},
		description: 'Structured filters applied before Screpy returns crawl data',
		displayOptions,
		options: [
			{
				displayName: 'Filter',
				name: 'values',
				values: [
					{
						displayName: 'Field',
						name: 'field',
						type: 'options',
						default: '',
						required: true,
						options: fields,
						description: 'Field to filter',
					},
					{
						displayName: 'Operator',
						name: 'operator',
						type: 'options',
						options: filterOperators,
						default: 'eq',
						description:
							'Numeric comparisons require numeric fields. Contains requires a string field.',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						description:
							'Use comma-separated values or a JSON array with In. Use true or false with Is Null; leave empty to check for null.',
					},
				],
			},
		],
		routing: {
			send: {
				preSend: [addCrawlFilters],
			},
		},
	};
}
