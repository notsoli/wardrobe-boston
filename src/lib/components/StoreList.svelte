<script lang="ts">
	import type { Store as StoreType } from '#lib/scripts/stores.ts';
	import { getActiveSlug } from '#lib/scripts/activeStore.svelte.ts';
	import Store from '#lib/components/Store.svelte';
	import Arrow from '#lib/components/Arrow.svelte';

	interface Props {
		list: StoreType[];
		name: string;
		description: string;
	}

	const { list, name, description }: Props = $props();
	const activeSlug = getActiveSlug();
</script>

<main>
	<header>
		<h2>{name}</h2>
		<a href="/">
			<p>Back</p>
			<Arrow />
		</a>
	</header>
	<p>{description}</p>
	<div class="stores">
		{#each list as store (store.slug)}
			<Store {store} active={store.slug === activeSlug()} />
		{/each}
	</div>
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.stores {
		margin-top: 1rem;
		display: flex;
		flex-direction: column;
		gap: 4rem;

		--line-x: -1.5rem;
		--line-width: 4px;
		--stop-y: calc(1.75rem * 1.3 / 2); /* middle of a store name's first line */
		position: relative;

		&::before {
			content: '';
			position: absolute;
			top: var(--stop-y);
			bottom: 0;
			left: calc(var(--line-x) - var(--line-width) / 2);
			width: var(--line-width);
			background-color: var(--c-text-transparent);
		}
	}

	header {
		display: flex;
		gap: 1rem;
		align-items: baseline;

		a {
			display: flex;
			align-items: baseline;
			gap: 0.25rem;
			height: 1rem;
		}
	}
</style>
