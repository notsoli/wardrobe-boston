<script lang="ts">
	import type { Store } from '#lib/scripts/stores.ts';
	import Hanger from './Hanger.svelte';

	interface Props {
		store: Store;
	}

	const { store }: Props = $props();

	const storeTypes = $derived.by(() => {
		const types = [];
		if (store.type.consignment) types.push('Consignment');
		if (store.type.vintage) types.push('Vintage');
		if (store.type.thrift) types.push('Thrift');
		if (store.type.retail) types.push('Retail');

		return types.join(', ');
	});

	function inPriceRange(level: number) {
		const [min, max] = store.price.range;
		return level >= min && level <= max;
	}
</script>

<div>
	<p>{store.neighborhood} • {storeTypes}</p>
	<div class="price">
		<p>{store.price.text}</p>
		<div class="hangers" aria-hidden="true">
			{#each { length: 4 }, level}
				<Hanger strokeColor={inPriceRange(level) ? 'var(--c-text)' : 'var(--c-text-transparent)'} />
			{/each}
		</div>
	</div>
</div>

<style>
	.price {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
	}

	.hangers {
		display: grid;
		grid-template-columns: repeat(4, calc(1cap * 483 / 278));
		gap: 0.25rem;
	}
</style>
