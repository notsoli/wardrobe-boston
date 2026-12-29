<script lang="ts">
	interface Props {
		text: string;
	}

	const { text }: Props = $props();
</script>

<!-- Pinned to the top left corner of the nearest positioned parent -->
<h4>{text}</h4>

<style>
	h4 {
		font-size: 1.25rem;
		font-family: var(--f-display);
		position: absolute;
		z-index: 2;
		top: 1rem;
		left: 0.5rem;
		transform: translateX(-50%) translateY(-50%) rotate(-30deg);
		background-color: var(--c-accent);
		text-box: trim-both cap alphabetic;
		padding: 0.25rem;
	}
</style>
