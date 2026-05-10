<script lang="ts">
	interface Props {
		variant?: 'default' | 'success' | 'warning' | 'danger' | 'accent';
		children?: import('svelte').Snippet;
	}

	let { variant = 'default', children }: Props = $props();
</script>

<span class="badge badge-{variant}">
	{@render children?.()}
</span>

<style>
	.badge {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 700;
		padding: 2px 8px;
		border-radius: 2px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		display: inline-flex;
		align-items: center;
		gap: 4px;
	}

	.badge-default {
		background: var(--bg-elevated);
		color: var(--text-secondary);
	}

	.badge-success {
		background: rgba(110, 208, 138, 0.15);
		color: var(--success);
	}

	.badge-warning {
		background: rgba(240, 192, 96, 0.15);
		color: var(--warning);
	}

	.badge-danger {
		background: rgba(240, 112, 112, 0.15);
		color: var(--danger);
	}

	.badge-accent {
		background: rgba(124, 111, 212, 0.15);
		color: var(--accent-bright);
	}
</style>
