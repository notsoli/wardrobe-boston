<script lang="ts">
	import type { Store } from '#lib/scripts/stores.ts';
	import Finds from './Finds.svelte';
	import Gallery from './Gallery.svelte';
	import StoreMeta from './StoreMeta.svelte';

	interface Props {
		store: Store;
		active?: boolean;
	}

	const { store, active = false }: Props = $props();
</script>

<article id={store.slug} class={{ active }}>
	<header>
		<h3>{store.name}</h3>
		<StoreMeta {store} />
	</header>

	<p>{store.description}</p>

	{#if store.gallery.length > 0}
		<Gallery slug={store.slug} photos={store.gallery} />
	{/if}

	{#if store.purchases.length > 0}
		<Finds slug={store.slug} items={store.purchases} />
	{/if}
</article>

<style>
	article {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		position: relative;

		/* Stop on the transit line, placed with the variables from StoreList.svelte */
		&::before {
			--size: 1rem;

			content: '';
			position: absolute;
			top: calc(var(--stop-y) - var(--size) / 2);
			left: calc(var(--line-x) - var(--size) / 2);
			width: var(--size);
			height: var(--size);
			border-radius: 50%;
			background-color: var(--c-text);
			box-shadow: 0 0 0 3px var(--c-bg);

			@media (prefers-reduced-motion: no-preference) {
				transition: background-color 500ms cubic-bezier(0.16, 1, 0.3, 1);
			}
		}

		&.active::before {
			background-color: var(--c-accent);
		}
	}

	header {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}
</style>
