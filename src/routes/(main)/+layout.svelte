<script lang="ts">
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import Map from '#lib/components/Map.svelte';
	import PhotoView from '#lib/components/PhotoView.svelte';
	import { trackActiveStore } from '#lib/scripts/activeStore.svelte.ts';
	import { mapPreview } from '#lib/scripts/mapPreview.svelte.ts';
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();

	const isIndex = $derived(page.route.id === '/(main)');
	// Linked straight to a store (the hash isn't available while prerendering)
	const toStore = $derived(!import.meta.env.SSR && page.url.hash !== '');

	const isCommentary = $derived(
		page.params.list === 'commentary' || mapPreview.href === '/commentary'
	);

	const activeStore = trackActiveStore();
</script>

<div class={['container', { index: isIndex, commentary: isCommentary }]}>
	<div class={['content', { index: isIndex }]}>
		<h1 class={{ index: isIndex, still: toStore }}>
			{#if isIndex}Wardrobe Boston{:else}<a href="/">Wardrobe Boston</a>{/if}
		</h1>
		{@render children?.()}
		<Footer />
	</div>
	<aside>
		<Map
			stores={page.data.stores ?? mapPreview.stores}
			listHref={mapPreview.href}
			activeSlug={page.data.stores ? activeStore.slug : mapPreview.activeSlug}
			onpick={activeStore.pick}
			fadeLeft
			fadeTop={isIndex}
		/>
	</aside>
	<PhotoView photo={page.state.photo} />
</div>

<style>
	h1 {
		font-size: min(
			3rem,
			(100vw - var(--margin-left) - var(--margin-right)) / 8.8
		); /* the title is about 8.8em wide */
		line-height: 1;
		margin-bottom: 1rem;
		white-space: nowrap;

		&.index {
			font-size: min(
				6rem,
				(100vw - var(--margin-left) - var(--margin-right)) / 4.8
			); /* "Wardrobe" is about 4.8em wide */
			white-space: normal;
			width: min-content;

			/* itty bitty phones */
			@media (width < 390px) {
				font-size: min(3rem, (100vw - var(--margin-left) - var(--margin-right)) / 6);
			}
		}
	}

	.content {
		display: flex;
		flex-direction: column;
		min-height: calc(100dvh - 3rem);
		margin: 2rem 0 1rem var(--margin-left);
		width: 30rem;
		max-width: calc(100vw - var(--margin-left) - var(--margin-right));
	}

	.container {
		--margin-left: 2.75rem;
		--margin-right: 2rem;

		background-color: var(--c-bg);
	}

	@media (width < 1000px) {
		.container.index {
			display: flex;
			flex-direction: column;
			height: 100dvh;

			aside {
				flex: 1;
				min-height: 12rem;
			}
		}

		.content.index {
			flex: none;
			min-height: 0;
		}

		.container:not(.index) aside {
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			height: 100lvh; /* doesn't resize as mobile browser bars show and hide */

			/* Dims the map so the text is readable. It's here rather than on the content
			   because the content moves during overscroll, which would uncover the map. */
			&::after {
				content: '';
				position: absolute;
				inset: 0;
				z-index: 3;
				background-color: var(--c-bg-overlay);
			}
		}

		.content:not(.index) {
			position: relative;
			z-index: 1;
			width: auto;
			max-width: none;
			margin: 0;
			padding: 2rem max(var(--margin-right), (100% - 30rem) / 2) 1rem
				max(var(--margin-left), (100% - 30rem) / 2);
		}
	}

	@media (width >= 1000px) {
		.container {
			display: flex;
		}

		aside {
			flex: 1;
			min-width: 0; /* don't let the map's aspect ratio widen the page */
			position: sticky;
			top: 0;
			height: 100dvh;
		}

		.content {
			margin-right: 1rem;

			&.index {
				position: relative;
				z-index: 1;
				margin-right: -20dvw;
				pointer-events: none; /* let the mouse reach dots beside the text */

				:global(:is(h1, p, a)) {
					pointer-events: auto;
				}
			}
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.content {
			transition: margin-right 500ms cubic-bezier(0.16, 1, 0.3, 1);
		}

		h1 {
			transition: font-size 500ms cubic-bezier(0.16, 1, 0.3, 1);

			/* Resizing after the page jumps to a store would push that store out of place */
			&.still {
				transition: none;
			}
		}
	}
</style>
