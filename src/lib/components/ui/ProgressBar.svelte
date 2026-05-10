<script lang="ts">
	interface Props {
		value: number;
		max: number;
		color?: string;
		height?: number;
		showLabel?: boolean;
		animated?: boolean;
	}

	let {
		value,
		max,
		color = 'var(--accent)',
		height = 8,
		showLabel = false,
		animated = true
	}: Props = $props();

	let percentage = $derived(max > 0 ? Math.min((value / max) * 100, 100) : 0);
</script>

<div class="progress-bar" style="height: {height}px">
	<div
		class="progress-fill"
		class:animated
		style="width: {percentage}%; background: {color};"
	></div>
	{#if showLabel}
		<span class="progress-label">{Math.round(percentage)}%</span>
	{/if}
</div>

<style>
	.progress-bar {
		width: 100%;
		background: var(--bg-border);
		border-radius: 2px;
		overflow: hidden;
		position: relative;
		image-rendering: pixelated;
	}

	.progress-fill {
		height: 100%;
		border-radius: 2px;
		transition: width 0.4s steps(20);
	}

	.progress-fill.animated {
		animation: glow-pulse 2s ease-in-out infinite;
	}

	.progress-label {
		position: absolute;
		right: 6px;
		top: 50%;
		transform: translateY(-50%);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-primary);
		text-shadow: 0 1px 2px rgba(0,0,0,0.8);
	}
</style>
