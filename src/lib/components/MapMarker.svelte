<script lang="ts">
	import { expoOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fade } from 'svelte/transition';

	interface Props {
		x: number;
		y: number;
		name: string;
		href: string;
		active?: boolean;
		onclick?: (event: MouseEvent) => void;
	}

	const { x, y, name, href, active = false, onclick }: Props = $props();
</script>

<a
	{href}
	{onclick}
	class={{ active }}
	style:--x={x}
	style:--y={y}
	transition:fade={{ duration: prefersReducedMotion.current ? 0 : 500, easing: expoOut }}
>
	<span class="dot"></span>
	<span class="label">{name}</span>
</a>

<style>
	a {
		--size: 20px;

		/* --map-left, --map-top and --unit come from Map.svelte */
		position: absolute;
		left: calc(var(--map-left) + var(--x) * var(--unit) - var(--size) / 2);
		top: calc(var(--map-top) + var(--y) * var(--unit) - var(--size) / 2);
		display: flex;
		align-items: center;
		gap: 0.25rem;
		height: var(--size);
		white-space: nowrap;
		pointer-events: none;

		&:is(:hover, :focus-visible, .active) {
			z-index: 1;

			.dot {
				background-color: var(--c-accent);
			}

			.label {
				opacity: 1;
			}
		}

		&:is(:hover, :focus-visible) {
			z-index: 2;
		}
	}

	.dot {
		flex: none;
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		background-color: var(--c-accent-transparent);
		pointer-events: auto;
	}

	.label {
		max-width: 12rem;
		text-box: trim-both cap alphabetic;
		padding: 0.25rem;
		background-color: var(--c-bg-overlay);
		white-space: wrap;
		line-height: 1.2;
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		.dot,
		.label {
			transition: 500ms cubic-bezier(0.16, 1, 0.3, 1);
			transition-property: background-color, opacity;
		}
	}
</style>
