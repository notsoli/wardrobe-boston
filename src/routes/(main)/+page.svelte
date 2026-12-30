<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import Bracket from '#lib/components/Bracket.svelte';
	import { mapPreview } from '#lib/scripts/mapPreview.svelte.ts';
	import { intro, lists } from '#lib/scripts/lists.ts';

	const CYCLE_MS = 20_000;
	const STORE_MS = 3_000;

	let current = $state(0);
	let hovering = $state(false);
	let focused = $state(false);

	$effect(() => {
		mapPreview.stores = lists[current].stores;
		mapPreview.href = `/${lists[current].slug}`;

		return () => {
			mapPreview.stores = undefined;
			mapPreview.href = undefined;
		};
	});

	$effect(() => {
		const slugs = lists[current].stores.filter((s) => s.position).map((s) => s.slug);
		let index = Math.floor(Math.random() * slugs.length);
		mapPreview.activeSlug = slugs[index];

		const timer = setInterval(() => {
			if (prefersReducedMotion.current || slugs.length === 0) return;
			index = (index + 1) % slugs.length;
			mapPreview.activeSlug = slugs[index];
		}, STORE_MS);

		return () => {
			clearInterval(timer);
			mapPreview.activeSlug = undefined;
		};
	});

	$effect(() => {
		if (hovering || focused || prefersReducedMotion.current) return;

		const next = (current + 1) % lists.length;
		const timer = setTimeout(() => (current = next), CYCLE_MS);
		return () => clearTimeout(timer);
	});

	function trackHover({ target }: PointerEvent) {
		hovering = target instanceof Element && target.closest('.lists a, .map a') !== null;
	}
</script>

<svelte:head>
	<title>Wardrobe Boston</title>
	<meta name="description" content={intro} />
</svelte:head>

<svelte:document onpointerover={trackHover} />

<main>
	<p>{intro}</p>
	<div class="lists">
		<span class="bracket" style:--row={current}>
			<Bracket />
		</span>
		<ul onfocusin={() => (focused = true)} onfocusout={() => (focused = false)}>
			{#each lists as { slug, name }, i (slug)}
				<li>
					<a href="/{slug}" onpointerenter={() => (current = i)} onfocus={() => (current = i)}>
						{name}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	p {
		width: 18rem;
		max-width: 100%;
	}

	.lists {
		position: relative;
		align-self: start;
		margin: auto 0;

		li {
			display: flex;
		}

		a,
		.bracket {
			font-size: 1.75rem;
			padding: 0.5rem 0;
		}

		.bracket {
			position: absolute;
			top: 0;
			right: calc(100% + 0.5rem);
			transform: translateY(calc(var(--row) * 100%));
			pointer-events: none;

			@media (prefers-reduced-motion: no-preference) {
				transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
			}
		}

		@media (width < 1000px) {
			margin: 1rem 0;
		}

		/* itty bitty phones */
		@media (width < 390px) {
			a,
			.bracket {
				font-size: 1.375rem;
				padding: 0.25rem 0;
			}
		}
	}
</style>
