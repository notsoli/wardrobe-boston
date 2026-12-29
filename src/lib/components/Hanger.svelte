<script lang="ts">
	interface Props {
		strokeColor?: string;
		strokeWidth?: number;
	}

	const { strokeColor = '#fff', strokeWidth = 30 }: Props = $props();
</script>

<svg viewBox="75 0 483 278" xmlns="http://www.w3.org/2000/svg">
	<path
		d="M282.11,51.81C282.11,31.6 298.24,15.21 318.1,15.21C337.96,15.21 354.09,31.6 354.09,51.81C354.09,72.01 337.96,88.41 318.1,88.41L318.1,115.16C318.1,115.16 192.58,176.12 103.15,219.55C93.72,224.13 88.71,234.6 91.06,244.81C93.4,255.02 102.49,262.26 112.97,262.26L519.87,262.26C530.4,262.26 539.53,254.94 541.81,244.65C544.1,234.37 538.94,223.87 529.39,219.41C455.83,185 364.74,142.39 364.74,142.39"
		fill="none"
		stroke={strokeColor}
		stroke-width={strokeWidth}
		stroke-linecap="square"
		stroke-linejoin="round"
	/>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		aspect-ratio: 483 / 278;
	}
</style>
