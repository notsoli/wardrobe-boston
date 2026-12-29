<script lang="ts">
	import Footer from '#lib/components/Footer.svelte';
	import type { LayoutProps } from './$types';

	const { children }: LayoutProps = $props();
</script>

<div class="page">
	<main class="prose">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.page {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: 4rem;
		max-width: 40rem;
		margin: 0 auto;
		padding: 2rem 2.5rem;
	}

	main {
		:global(a) {
			text-decoration: underline;
			text-underline-offset: 0.15em;
		}

		:global(h1) {
			line-height: 1;
		}

		:global(h1 a) {
			text-decoration: none;
		}
	}
</style>
