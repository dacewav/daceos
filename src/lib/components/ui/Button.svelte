<script lang="ts">
	interface Props {
		variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
		size?: 'sm' | 'md' | 'lg';
		disabled?: boolean;
		loading?: boolean;
		onclick?: () => void;
		children?: import('svelte').Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		disabled = false,
		loading = false,
		onclick,
		children
	}: Props = $props();
</script>

<button
	class="btn btn-{variant} btn-{size}"
	class:loading
	{disabled}
	{onclick}
>
	{#if loading}
		<span class="spinner"></span>
	{/if}
	{@render children?.()}
</button>

<style>
	.btn {
		font-family: var(--font-body);
		font-weight: 600;
		border: none;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
		transition: all 0.15s ease;
		border-radius: 4px;
	}

	.btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	/* Sizes */
	.btn-sm {
		font-size: var(--text-sm);
		padding: 6px 12px;
	}

	.btn-md {
		font-size: var(--text-base);
		padding: 10px 20px;
	}

	.btn-lg {
		font-size: var(--text-lg);
		padding: 14px 28px;
	}

	/* Variants */
	.btn-primary {
		background: var(--accent);
		color: white;
	}

	.btn-primary:hover:not(:disabled) {
		background: var(--accent-bright);
	}

	.btn-secondary {
		background: var(--bg-elevated);
		color: var(--text-primary);
		border: 1px solid var(--bg-border);
	}

	.btn-secondary:hover:not(:disabled) {
		border-color: var(--accent-dim);
	}

	.btn-ghost {
		background: transparent;
		color: var(--text-secondary);
	}

	.btn-ghost:hover:not(:disabled) {
		color: var(--text-primary);
		background: var(--bg-elevated);
	}

	.btn-danger {
		background: var(--danger);
		color: white;
	}

	.btn-danger:hover:not(:disabled) {
		opacity: 0.9;
	}

	/* Loading spinner */
	.spinner {
		width: 14px;
		height: 14px;
		border: 2px solid transparent;
		border-top-color: currentColor;
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
	}

	@keyframes spin {
		to { transform: rotate(360deg); }
	}

	.loading {
		pointer-events: none;
	}
</style>
