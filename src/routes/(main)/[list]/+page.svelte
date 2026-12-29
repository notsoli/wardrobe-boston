<script lang="ts">
	import StoreList from '#lib/components/StoreList.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.name} | Wardrobe Boston</title>
	<meta name="description" content={data.description} />
</svelte:head>

<StoreList list={data.stores} name={data.name} description={data.description} />
