<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import "#lib/stylesheets/reset.css";
	import "#lib/stylesheets/global.css";
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
