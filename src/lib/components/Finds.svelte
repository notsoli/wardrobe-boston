<script lang="ts">
	import type { Photo } from '#lib/scripts/stores.ts';
	import { getPhoto } from '#lib/scripts/photos.ts';
	import { openPhoto } from '#lib/scripts/photoView.ts';
	import Hanger from './Hanger.svelte';
	import TiltedLabel from './TiltedLabel.svelte';

	interface Props {
		slug: string;
		items: Photo[];
	}

	const { slug, items }: Props = $props();
</script>

<section>
	<TiltedLabel text="Finds" />
	<div class="rack" style:--count={items.length}>
		{#each items as item (item.file)}
			<button class="item" onclick={() => openPhoto(slug, item)}>
				<div class="hanger"><Hanger strokeColor="var(--c-text)" strokeWidth={22} /></div>
				<enhanced:img
					src={getPhoto(slug, item.file)}
					alt={item.alt}
					sizes="min(9rem, 30vw)"
					loading="lazy"
				/>
			</button>
		{/each}
	</div>
</section>

<style>
	section {
		container-type: inline-size;
		position: relative;
		isolation: isolate;
		padding-top: 1rem;
	}

	.rack {
		--item: 30cqw;
		--extra: 1cqw;

		/* Distance from one item's left edge to the next. Normally two thirds of an item,
		   which hides the last third. A longer rack uses whatever makes it fit: take out
		   the hovered item, the last item and the extra space, then split what's left
		   between the remaining gaps. */
		--step: min(
			var(--item) * 2 / 3,
			(100cqw - 2 * var(--item) - var(--extra)) / max(var(--count) - 2, 1)
		);

		--slide: calc(var(--item) - var(--step) + var(--extra));

		display: flex;
		align-items: start;
		padding-top: 1rem;
	}

	.item {
		flex: none;
		width: var(--item);
		z-index: 0;
		transform-origin: top center;

		& + & {
			margin-left: calc(var(--step) - var(--item));
		}

		@media (hover: hover) {
			&:hover {
				transform: scale(1.05);
				z-index: 1;

				& ~ .item {
					transform: translateX(var(--slide));
				}
			}
		}

		@media (prefers-reduced-motion: no-preference) {
			transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
		}
	}

	.hanger {
		width: 65%;
		margin: 0 auto;
	}

	enhanced\:img {
		position: relative;
		display: block;
		width: 100%;
		height: auto;
		margin-top: -12%;
	}
</style>
