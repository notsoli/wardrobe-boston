<!-- Dev only: shows the cursor position in map units. To remove it, delete this file
     and the two MapDebug lines in Map.svelte. -->
<script lang="ts">
	let overlay: HTMLDivElement;
	let cursor = $state<{ left: number; top: number; x: number; y: number; flip: boolean }>();

	function track(event: PointerEvent) {
		const { left, top, width, height } = overlay.getBoundingClientRect();
		const cx = event.clientX - left;
		const cy = event.clientY - top;

		if (cx < 0 || cy < 0 || cx > width || cy > height) {
			cursor = undefined;
			return;
		}

		// Measured from the drawn map, so it stays right however the map is cropped
		const map = overlay.parentElement!.querySelector('svg')!.getBoundingClientRect();
		const unit = map.width / 1000;
		cursor = {
			left: cx,
			top: cy,
			x: Math.round((event.clientX - map.left) / unit),
			y: Math.round((event.clientY - map.top) / unit),
			flip: cx > width / 2 // stay inside the map near its right edge
		};
	}
</script>

<svelte:window onpointermove={track} />
<svelte:document onpointerleave={() => (cursor = undefined)} />

<div class="overlay" bind:this={overlay} aria-hidden="true">
	{#if cursor}
		<output class={{ flip: cursor.flip }} style:left="{cursor.left}px" style:top="{cursor.top}px">
			x: {cursor.x}, y: {cursor.y}
		</output>
	{/if}
</div>

<style>
	.overlay {
		position: absolute;
		inset: 0;
		z-index: 10;
		pointer-events: none;
	}

	output {
		position: absolute;
		translate: 1rem -50%;
		padding: 0.5rem;
		background-color: #000;
		color: #fff;
		font: 14px/1 monospace;
		white-space: nowrap;

		&.flip {
			translate: calc(-100% - 1rem) -50%;
		}
	}
</style>
