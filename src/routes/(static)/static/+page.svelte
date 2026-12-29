<script lang="ts">
	import Hanger from '#lib/components/Hanger.svelte';
	import StoreMeta from '#lib/components/StoreMeta.svelte';
	import TiltedLabel from '#lib/components/TiltedLabel.svelte';
	import { intro, lists } from '#lib/scripts/lists.ts';
	import { getPhoto } from '#lib/scripts/photos.ts';
	import type { Photo } from '#lib/scripts/stores.ts';
</script>

<svelte:head>
	<title>Plain Version | Wardrobe Boston</title>
	<meta name="description" content={intro} />
</svelte:head>

{#snippet picture(slug: string, { file, alt, caption }: Photo, onHanger = false)}
	<figure>
		{#if onHanger}
			<div class="hanger" aria-hidden="true">
				<Hanger strokeColor="var(--c-text)" strokeWidth={22} />
			</div>
		{/if}
		<enhanced:img
			src={getPhoto(slug, file)}
			{alt}
			sizes={onHanger ? 'min(11rem, 50vw)' : 'min(35rem, 100vw)'}
			loading="lazy"
		/>
		{#if caption}
			<figcaption><p>{caption}</p></figcaption>
		{/if}
	</figure>
{/snippet}

<h1><a href="/">Wardrobe Boston</a></h1>
<p>{intro}</p>
<p>This is the plain version. There’s also <a href="/">one with a map</a>.</p>

{#each lists as { slug, name, description, stores } (slug)}
	<section class={['list prose', { commentary: slug === 'commentary' }]}>
		<h2>{name}</h2>
		<p>{description}</p>

		{#each stores as store (store.slug)}
			<article class="prose" id={store.slug}>
				<h3>{store.name}</h3>
				<StoreMeta {store} />
				<p>{store.description}</p>

				{#if store.gallery.length > 0}
					<section class="photos">
						<TiltedLabel text="Gallery" />
						{#each store.gallery as photo (photo.file)}
							{@render picture(store.slug, photo)}
						{/each}
					</section>
				{/if}

				{#if store.purchases.length > 0}
					<section class="photos finds">
						<TiltedLabel text="Finds" />
						{#each store.purchases as item (item.file)}
							{@render picture(store.slug, item, true)}
						{/each}
					</section>
				{/if}
			</article>
		{/each}
	</section>
{/each}

<style>
	h1 {
		font-size: min(6rem, (100vw - 5rem) / 4.8); /* "Wardrobe" is about 4.8em wide */
		width: min-content;
	}

	h2 {
		font-size: 2.25rem;
	}

	.list {
		margin-top: 5rem;
	}

	article {
		margin-top: 3.5rem;
	}

	.photos {
		position: relative;
		display: grid;
		gap: 1.5rem;
		margin-top: 1.5rem;
		padding-top: 1rem;
	}

	enhanced\:img {
		display: block;
		max-width: 100%;
		height: auto;
		max-height: 80vh;
		object-fit: contain;
		object-position: left;
	}

	figcaption {
		margin-top: 0.5rem;
		font-size: 0.875rem;
	}

	.finds {
		grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
		padding-top: 2rem;

		enhanced\:img {
			position: relative;
			width: 100%;
			margin-top: -12%;
		}
	}

	.hanger {
		width: 65%;
		margin: 0 auto;
	}
</style>
