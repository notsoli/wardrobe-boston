<script lang="ts">
	import type { Photo } from '#lib/scripts/stores.ts';
	import { getPhoto } from '#lib/scripts/photos.ts';
	import { openPhoto } from '#lib/scripts/photoView.ts';
	import TiltedLabel from './TiltedLabel.svelte';

	interface Props {
		slug: string;
		photos: Photo[];
	}

	const { slug, photos }: Props = $props();
</script>

<section>
	<TiltedLabel text="Gallery" />
	<div>
		{#each photos as photo (photo.file)}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
			<figure onclick={() => openPhoto(slug, photo)}>
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button>
					<enhanced:img
						src={getPhoto(slug, photo.file)}
						alt={photo.alt}
						sizes="min(18rem, 60vw)"
						loading="lazy"
					/>
				</button>
				{#if photo.caption}
					<figcaption><p>{photo.caption}</p></figcaption>
				{/if}
			</figure>
		{/each}
	</div>
</section>

<style>
	section {
		--hover-scale: 1.05;

		container-type: inline-size;
		width: 100%;
		position: relative;
		isolation: isolate;
		padding-top: 1rem;
	}

	figure {
		--hover-growth: calc((var(--hover-scale) - 1) * 60cqw);

		display: grid;
		grid-template-columns: 60% 1fr;
		column-gap: 1rem;
		cursor: pointer;

		& + & {
			margin-top: -8%;
		}

		&:nth-child(even) {
			grid-template-columns: 1fr 60%;

			button {
				grid-column: 2;
				transform-origin: top right;
			}

			figcaption {
				grid-column: 1;
			}
		}
	}

	enhanced\:img {
		display: block;
		width: 100%;
		height: auto;
	}

	button {
		align-self: start;
		grid-row: 1;
		z-index: 0;
		transform-origin: top left;

		@media (hover: hover) {
			&:hover {
				transform: scale(var(--hover-scale));
				z-index: 1;

				& + figcaption {
					transform: translateX(var(--hover-growth));
				}

				figure:nth-child(even) & + figcaption {
					transform: translateX(calc(-1 * var(--hover-growth)));
				}
			}
		}
	}

	figcaption {
		grid-row: 1;
		align-self: center;
		font-size: 0.8rem;

		figure:first-child & {
			align-self: start;
		}

		figure:last-child:not(:first-child) & {
			align-self: end;
		}
	}

	@container (width < 30rem) {
		figcaption p {
			display: -webkit-box;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 3;
			line-clamp: 3;
			overflow: hidden;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		button,
		figcaption {
			transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
		}
	}
</style>
