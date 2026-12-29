<script lang="ts">
	interface Props {
		strokeColor?: string;
		strokeWidth?: number;
	}

	const { strokeColor = 'var(--c-accent)', strokeWidth = 11.52 }: Props = $props();
</script>

<svg viewBox="0 0 18 93" xmlns="http://www.w3.org/2000/svg">
	<path
		d="M11.62,5.89C8.46,5.89 5.89,8.46 5.89,11.62L5.89,81.17C5.89,84.33 8.46,86.89 11.62,86.89"
		fill="none"
		stroke={strokeColor}
		stroke-width={strokeWidth}
		stroke-linecap="square"
	/>
</svg>

<style>
	svg {
		flex: none;
		height: 1.5cap;
		margin-block: -0.25cap;
		aspect-ratio: 18 / 93;
	}

	@media (prefers-reduced-motion: no-preference) {
		path {
			transition: stroke 500ms cubic-bezier(0.16, 1, 0.3, 1);
		}
	}
</style>
