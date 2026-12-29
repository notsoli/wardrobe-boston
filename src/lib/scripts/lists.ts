import { commentary, locals, visitors, type Store } from './stores.ts';

export type List = { slug: string; name: string; description: string; stores: Store[] };

export const intro =
	'An opinionated guide to shopping in Boston, Massachusetts, for wearers of unusual clothing.';

export const lists: List[] = [
	{
		slug: 'visitor-guide',
		name: 'For Visitors',
		description:
			'A sampling of retail, consignment, vintage, and thrift, taking you from Jamaica Plain, downtown, and into Cambridge.',
		stores: visitors
	},
	{
		slug: 'local-guide',
		name: 'For Locals',
		description:
			'Stores a bit too inconvenient, niche, or similar to previous entries to put in the visitor list. If you haven’t already, hit those first!',
		stores: locals
	},
	{
		slug: 'commentary',
		name: 'Commentary',
		description: 'Every other store I’ve been to that doesn’t appear on either list.',
		stores: commentary
	}
];
