import {
	NodeOperationError,
	type IDataObject,
	type IExecuteSingleFunctions,
	type INodeExecutionData,
	type IHttpRequestOptions,
} from 'n8n-workflow';

type FilterValue = string | number | boolean | null;

type FilterInput = {
	field?: string;
	operator?: string;
	value?: FilterValue;
};

type FixedCollection<T> = {
	values?: T[];
};

type CrawlSelectionInput = {
	projectUid?: string;
	crawlUid?: string;
};

type MapTrackerRuleInput = {
	field?: string;
	operator?: string;
	value?: string;
};

function bodyObject(requestOptions: IHttpRequestOptions): IDataObject {
	if (
		requestOptions.body !== null &&
		typeof requestOptions.body === 'object' &&
		!Array.isArray(requestOptions.body) &&
		!(requestOptions.body instanceof URLSearchParams) &&
		!Buffer.isBuffer(requestOptions.body)
	) {
		return requestOptions.body as IDataObject;
	}

	requestOptions.body = {};

	return requestOptions.body as IDataObject;
}

function requiredString(
	value: unknown,
	fieldName: string,
	context: IExecuteSingleFunctions,
): string {
	if (typeof value !== 'string' || value.trim() === '') {
		throw new NodeOperationError(context.getNode(), `${fieldName} is required.`);
	}

	return value.trim();
}

function inValues(value: FilterValue | undefined, context: IExecuteSingleFunctions): FilterValue[] {
	if (typeof value !== 'string') {
		throw new NodeOperationError(
			context.getNode(),
			'Filter values for the In operator must be a comma-separated list or a JSON array.',
		);
	}

	const trimmed = value.trim();
	let values: FilterValue[];

	if (trimmed.startsWith('[')) {
		try {
			const parsed = JSON.parse(trimmed) as unknown;

			if (!Array.isArray(parsed)) {
				throw new Error('Expected an array');
			}

			values = parsed as FilterValue[];
		} catch {
			throw new NodeOperationError(
				context.getNode(),
				'Filter values must contain a valid JSON array.',
			);
		}
	} else {
		values = trimmed
			.split(',')
			.map((item) => item.trim())
			.filter((item) => item !== '');
	}

	if (values.length === 0 || values.length > 100) {
		throw new NodeOperationError(
			context.getNode(),
			'Filter values must contain between 1 and 100 items.',
		);
	}

	return values;
}

export async function addCrawlFilters(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const collection = this.getNodeParameter('filters', {}) as FixedCollection<FilterInput>;
	const filters = collection.values ?? [];

	if (filters.length > 20) {
		throw new NodeOperationError(this.getNode(), 'A request can contain at most 20 filters.');
	}

	requestOptions.qs ??= {};

	for (const [index, filter] of filters.entries()) {
		const field = requiredString(filter.field, 'Filter field', this);
		const operator = requiredString(filter.operator, 'Filter operator', this);

		requestOptions.qs[`filters[${index}][field]`] = field;
		requestOptions.qs[`filters[${index}][operator]`] = operator;

		if (operator === 'in') {
			for (const [valueIndex, value] of inValues(filter.value, this).entries()) {
				requestOptions.qs[`filters[${index}][value][${valueIndex}]`] = value;
			}

			continue;
		}

		if (operator === 'is_null') {
			if (filter.value !== undefined && filter.value !== null && filter.value !== '') {
				requestOptions.qs[`filters[${index}][value]`] = filter.value;
			}

			continue;
		}

		if (filter.value === undefined || filter.value === null || filter.value === '') {
			throw new NodeOperationError(this.getNode(), 'Filter value is required.');
		}

		requestOptions.qs[`filters[${index}][value]`] = filter.value;
	}

	return requestOptions;
}

export async function buildProjectComparisonBody(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const projects = this.getNodeParameter('projectUids', {}) as FixedCollection<{
		projectUid?: string;
	}>;
	const projectUids = (projects.values ?? []).map((project) =>
		requiredString(project.projectUid, 'Project UID', this),
	);

	if (projectUids.length < 2 || projectUids.length > 5) {
		throw new NodeOperationError(this.getNode(), 'Select between 2 and 5 projects.');
	}

	if (new Set(projectUids).size !== projectUids.length) {
		throw new NodeOperationError(this.getNode(), 'Project UIDs must be unique.');
	}

	const selections = this.getNodeParameter(
		'crawlSelections',
		{},
	) as FixedCollection<CrawlSelectionInput>;
	const crawlSelections = (selections.values ?? []).map((selection) => ({
		project_uid: requiredString(selection.projectUid, 'Selection project UID', this),
		crawl_uid: requiredString(selection.crawlUid, 'Selection crawl UID', this),
	}));

	if (crawlSelections.length > 5) {
		throw new NodeOperationError(this.getNode(), 'Add at most 5 crawl selections.');
	}

	const body = bodyObject(requestOptions);
	body.project_uids = projectUids;

	if (crawlSelections.length > 0) {
		body.crawl_selections = crawlSelections;
	}

	return requestOptions;
}

export async function buildCrawlComparisonBody(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const firstCrawlUid = requiredString(
		this.getNodeParameter('firstCrawlUid'),
		'First crawl UID',
		this,
	);
	const secondCrawlUid = requiredString(
		this.getNodeParameter('secondCrawlUid'),
		'Second crawl UID',
		this,
	);

	if (firstCrawlUid === secondCrawlUid) {
		throw new NodeOperationError(this.getNode(), 'The two crawl UIDs must be different.');
	}

	const body = bodyObject(requestOptions);
	body.first = {
		project_uid: requiredString(
			this.getNodeParameter('firstProjectUid'),
			'First project UID',
			this,
		),
		crawl_uid: firstCrawlUid,
	};
	body.second = {
		project_uid: requiredString(
			this.getNodeParameter('secondProjectUid'),
			'Second project UID',
			this,
		),
		crawl_uid: secondCrawlUid,
	};

	return requestOptions;
}

export async function addMapTrackerMatchRules(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const mode = this.getNodeParameter('mapTrackerMatchRulesMode', 'unchanged') as string;

	if (mode === 'unchanged') {
		return requestOptions;
	}

	const body = bodyObject(requestOptions);

	if (mode === 'clear') {
		body.map_tracker_match_rules = null;

		return requestOptions;
	}

	const collection = this.getNodeParameter('mapTrackerMatchRules', {}) as {
		rules?: MapTrackerRuleInput[];
	};
	const rules = (collection.rules ?? []).map((rule) => ({
		field: requiredString(rule.field, 'Match rule field', this),
		operator: requiredString(rule.operator, 'Match rule operator', this),
		value: rule.value?.trim() || null,
	}));

	if (rules.length === 0) {
		throw new NodeOperationError(this.getNode(), 'Add at least one map tracker match rule.');
	}

	body.map_tracker_match_rules = rules;

	return requestOptions;
}

export async function extractQuickWins(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
): Promise<INodeExecutionData[]> {
	const output: INodeExecutionData[] = [];

	for (const item of items) {
		const data = item.json.data;

		if (!Array.isArray(data)) {
			throw new NodeOperationError(
				this.getNode(),
				'Screpy returned an invalid Quick Wins response.',
			);
		}

		if (data.length === 0) {
			const meta = item.json.meta as IDataObject | undefined;
			const warnings = meta?.warnings;

			if (Array.isArray(warnings) && warnings.length > 0) {
				output.push({
					...item,
					json: {
						data: [],
						links: item.json.links ?? {},
						meta,
					},
				});
			}

			continue;
		}

		for (const row of data) {
			output.push({
				...item,
				json:
					row !== null && typeof row === 'object' && !Array.isArray(row)
						? (row as IDataObject)
						: { data: row },
			});
		}
	}

	return output;
}
