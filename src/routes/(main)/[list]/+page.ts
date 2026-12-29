import { error } from '@sveltejs/kit';
import { lists } from '#lib/scripts/lists.ts';
import type { EntryGenerator, PageLoad } from './$types';

// Every list gets its own prerendered HTML page
export const entries: EntryGenerator = () => lists.map(({ slug }) => ({ list: slug }));

export const load: PageLoad = ({ params }) => {
	const list = lists.find(({ slug }) => slug === params.list);
	if (!list) error(404, 'Page not found');
	return list;
};
