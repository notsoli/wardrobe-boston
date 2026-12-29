<script lang="ts">
	import { page } from '$app/state';

	const allLinks = [
		{ href: '/', name: 'Interactive version' },
		{ href: '/static', name: 'Accessible version' },
		{ href: '/ai', name: 'AI disclosure' }
	];

	const isInteractive = $derived(page.route.id?.startsWith('/(main)'));
	const links = $derived(
		allLinks.filter(({ href }) => (href === '/' ? !isInteractive : href !== page.url.pathname))
	);
</script>

<footer>
	<p>
		© 2027 Sam Randa{#each links as { href, name } (href)}&nbsp;• <a {href}>{name}</a>{/each}
	</p>
</footer>

<style>
	a {
		text-decoration: underline;
		text-underline-offset: 0.15em;
	}
</style>
