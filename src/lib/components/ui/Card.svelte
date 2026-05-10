<script lang="ts">
	interface Props {
		variant?: 'default' | 'elevated' | 'pixel';
		padding?: 'none' | 'sm' | 'md' | 'lg';
		onclick?: () => void;
		children?: import('svelte').Snippet;
	}

	let {
		variant = 'default',
		padding = 'md',
		onclick,
		children
	}: Props = $props();
</script>

<div
	class="card card-{variant} pad-{padding}"
	class:clickable={!!onclick}
	{onclick}
	role={onclick ? 'button' : undefined}
	tabindex={onclick ? 0 : undefined}
	onkeydown={onclick ? (e) => e.key === 'Enter' && onclick() : undefined}
>
	{@render children?.()}
</div>

<style>
	.card {
		background: var(--bg-surface);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		animation: fade-in 0.3s ease-out both;
	}

	.card-elevated {
		background: var(--bg-elevated);
	}

	.card-pixel {
		border-radius: 0;
		box-shadow:
			-2px 0 0 var(--bg-border),
			 2px 0 0 var(--bg-border),
			 0 -2px 0 var(--bg-border),
			 0  2px 0 var(--bg-border);
		border: none;
	}

	.pad-none { padding: 0; }
	.pad-sm  { padding: var(--space-sm); }
	.pad-md  { padding: var(--space-md); }
	.pad-lg  { padding: var(--space-lg); }

	.clickable {
		cursor: pointer;
		transition: border-color 0.15s, transform 0.1s;
	}

	.clickable:hover {
		border-color: var(--accent-dim);
	}

	.clickable:active {
		transform: scale(0.99);
	}
</style>
