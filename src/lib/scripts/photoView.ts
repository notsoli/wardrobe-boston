import { goto } from '$app/navigation';
import { page } from '$app/state';
import type { Photo } from './stores.ts';

// The open photo lives in the page's history state. When it covers the whole screen it gets
// its own history entry, so the browser's back button closes it. Beside the list it reuses
// the current entry: going back would also undo any scrolling done while it was open.

export const besideList = 'width >= 1000px';

function setState(state: App.PageState, replace: boolean) {
	void goto(location.href, { shallow: true, replace, state });
}

export function openPhoto(slug: string, { file, alt, caption }: Photo) {
	const current = page.state.photo;
	if (current?.slug === slug && current.file === file) {
		closePhoto();
		return;
	}

	const ownEntry = current ? current.ownEntry : !matchMedia(`(${besideList})`).matches;
	setState({ photo: { slug, file, alt, caption, ownEntry } }, !ownEntry || current !== undefined);
}

export function closePhoto() {
	if (page.state.photo?.ownEntry) history.back();
	else setState({}, true);
}
