<script lang="ts">
	interface Props {
		strokeColor?: string;
		strokeWidth?: number;
	}

	const { strokeColor = '#fff', strokeWidth = 4 }: Props = $props();
</script>

<svg viewBox="0 0 35 29" xmlns="http://www.w3.org/2000/svg">
	<g fill="none" stroke={strokeColor} stroke-width={strokeWidth} stroke-linejoin="round">
		<path d="M31.946,2.084L31.946,14.809L2.946,14.809" />
		<path d="M12.805,3.909L2.946,14.809L12.805,25.668" stroke-linecap="square" />
	</g>
</svg>

<style>
	svg {
		flex: none;
		height: 1.25ex;
		aspect-ratio: 35 / 29;
	}
</style>
