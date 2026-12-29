<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { fade } from 'svelte/transition';
	import { getPhoto } from '#lib/scripts/photos.ts';
	import { besideList, closePhoto } from '#lib/scripts/photoView.ts';
	import Arrow from './Arrow.svelte';

	interface Props {
		photo: App.PageState['photo'];
	}

	const { photo }: Props = $props();

	const beside = new MediaQuery(besideList);

	let dialog: HTMLDialogElement;
	let shown = $state<App.PageState['photo']>(); // keeps the last photo up while fading out
	let swapping = false;
	let closing = false;

	$effect(() => {
		closing = false;
		if (!photo) {
			dialog.close();
			return;
		}

		swapping = dialog.open;
		shown = photo;

		if (dialog.open && dialog.matches(':modal') === beside.current) dialog.close();
		if (!dialog.open) {
			if (beside.current) dialog.show();
			else dialog.showModal();
		}
	});

	function close() {
		if (!photo || closing) return;
		closing = true;
		closePhoto();
	}

	function onclick({ target }: MouseEvent) {
		if (!(target instanceof Element)) return;
		if (dialog.contains(target) || !target.closest('a, button, figure')) close();
	}

	const OUT_MS = 60;
	const IN_MS = 120;
	const animate = () => swapping && !prefersReducedMotion.current;
	const fadeOut = (node: Element) => fade(node, { duration: animate() ? OUT_MS : 0 });
	const fadeIn = (node: Element) =>
		fade(node, animate() ? { delay: OUT_MS, duration: IN_MS } : { duration: 0 });
</script>

<svelte:window
	{onclick}
	onkeydown={(event: KeyboardEvent) => {
		if (event.key === 'Escape') close();
	}}
/>

<dialog
	bind:this={dialog}
	aria-label="Photo"
	oncancel={(event) => {
		event.preventDefault();
		close();
	}}
	onclose={() => {
		if (!dialog.open) close();
	}}
>
	{#if shown}
		<button class="back">
			<span>Back</span>
			<Arrow />
		</button>
		<div class="stage">
			{#key `${shown.slug}/${shown.file}`}
				<figure in:fadeIn out:fadeOut>
					<enhanced:img
						src={getPhoto(shown.slug, shown.file)}
						alt={shown.alt}
						sizes="(width >= 1000px) calc((100vw - 38rem) * 0.65), 85vw"
					/>
					{#if shown.caption}
						<figcaption><p>{shown.caption}</p></figcaption>
					{/if}
				</figure>
			{/key}
		</div>
	{/if}
</dialog>

<style>
	dialog {
		position: fixed;
		z-index: 4;
		inset: 0;
		box-sizing: border-box;
		width: auto;
		height: auto;
		max-width: none;
		max-height: none;
		margin: 0;
		padding: 2rem;
		border: 0;
		color: inherit;
		background-color: var(--c-bg);
		cursor: pointer;

		/* Hidden with visibility instead of display, which Firefox can't fade out */
		display: flex;
		flex-direction: column;
		gap: 1rem;
		visibility: hidden;
		opacity: 0;

		&[open] {
			visibility: visible;
			opacity: 1;
		}

		&::backdrop {
			background: none;
			cursor: pointer;
		}

		@media (width >= 1000px) {
			left: calc(var(--margin-left) + 30rem + 1rem);
			background-color: var(--c-bg-overlay);
		}

		@media (prefers-reduced-motion: no-preference) {
			transition:
				opacity 120ms ease-out,
				visibility 0s 120ms;

			&[open] {
				transition-delay: 0s;
			}
		}
	}

	:global(:root:has(dialog:modal)) {
		overflow: hidden;
		scrollbar-gutter: stable;
	}

	.back {
		display: flex;
		align-items: baseline;
		align-self: start;
		gap: 0.25em;
		font-size: 2rem;
		line-height: 1.25;
	}

	.stage {
		flex: 1;
		min-height: 0;
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
	}

	figure {
		grid-area: 1 / 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}

	enhanced\:img {
		height: auto;
		min-height: 0;
		max-width: 85%;
		max-height: 60dvh;
		object-fit: contain;

		@media (width >= 1000px) {
			max-width: 65%;
		}
	}

	figcaption {
		flex: none;
		max-width: 30rem;
	}
</style>
