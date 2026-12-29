import { createContext } from 'svelte';
import { on } from 'svelte/events';
import { prefersReducedMotion } from 'svelte/motion';
import { goto } from '$app/navigation';
import { page } from '$app/state';

const [getActiveSlug, setActiveSlug] = createContext<() => string | undefined>();
export { getActiveSlug };

export function trackActiveStore() {
	let activeSlug = $state<string>();
	setActiveSlug(() => activeSlug);
	let picked: { slug: string; scrollY?: number } | undefined;

	function updateActive() {
		if (picked) {
			const scrolling = picked.scrollY === undefined;
			if (scrolling || picked.scrollY === window.scrollY) return;
			picked = undefined;
		}

		// Active is the last store to start above this line. The line sits 25% down the
		// screen, then slides to the bottom as the page ends so the last stores get a turn.
		const { scrollHeight, clientHeight } = document.documentElement;
		const remaining = scrollHeight - clientHeight - window.scrollY;
		const line = Math.max(clientHeight * 0.25, clientHeight - remaining);

		const stores = page.data.stores ?? [];
		const current = stores.findLast(({ slug }) => {
			const article = document.getElementById(slug);
			return article && article.getBoundingClientRect().top <= line;
		});
		activeSlug = (current ?? stores[0])?.slug;
	}

	// At the top of the screen, or as close as the end of the page allows
	function isScrolledTo(article: HTMLElement) {
		const { scrollHeight, clientHeight } = document.documentElement;
		const remaining = scrollHeight - clientHeight - window.scrollY;
		return Math.abs(Math.min(article.getBoundingClientRect().top, remaining)) < 1;
	}

	function pickLinked() {
		const slug = location.hash.slice(1);
		const article = page.data.stores?.some((store) => store.slug === slug)
			? document.getElementById(slug)
			: null;
		if (!article || !isScrolledTo(article)) return;

		picked = { slug, scrollY: window.scrollY };
		activeSlug = slug;
	}

	function pick(slug: string, event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

		const article = document.getElementById(slug);
		if (!article) return;

		event.preventDefault();
		picked = { slug };
		activeSlug = slug;
		void goto(`#${slug}`, { shallow: true, replace: true, state: page.state });

		if (isScrolledTo(article)) settle(); // no scroll will happen

		article.scrollIntoView({ behavior: prefersReducedMotion.current ? 'instant' : 'smooth' });
	}

	function settle() {
		if (picked) picked.scrollY ??= window.scrollY;
	}

	function unpick() {
		picked = undefined;
	}

	$effect(() => {
		picked = undefined;
		updateActive();

		const frame = requestAnimationFrame(pickLinked); // after the page jumps to the link
		return () => cancelAnimationFrame(frame);
	});

	$effect(() => {
		const listeners = [
			on(window, 'scroll', updateActive),
			on(window, 'resize', updateActive),
			on(window, 'scrollend', settle),
			on(window, 'hashchange', pickLinked),
			on(window, 'wheel', unpick, { passive: true }),
			on(window, 'touchmove', unpick, { passive: true })
		];
		return () => listeners.forEach((off) => off());
	});

	return {
		get slug() {
			return activeSlug;
		},
		pick
	};
}
