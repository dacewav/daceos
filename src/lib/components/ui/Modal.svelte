<script lang="ts">
	interface Props {
		open: boolean;
		title?: string;
		onclose?: () => void;
		children?: import('svelte').Snippet;
	}

	let { open = $bindable(false), title, onclose, children }: Props = $props();

	function handleBackdrop(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			open = false;
			onclose?.();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			open = false;
			onclose?.();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="modal-backdrop" onclick={handleBackdrop}>
		<div class="modal animate-pop" role="dialog" aria-modal="true">
			{#if title}
				<div class="modal-header">
					<h3>{title}</h3>
					<button class="close-btn" onclick={() => { open = false; onclose?.(); }}>✕</button>
				</div>
			{/if}
			<div class="modal-body">
				{@render children?.()}
			</div>
		</div>
	</div>
{/if}

<style>
	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.7);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 1000;
		padding: var(--space-md);
	}

	.modal {
		background: var(--bg-elevated);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		width: 100%;
		max-width: 480px;
		max-height: 80vh;
		overflow-y: auto;
	}

	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-md) var(--space-lg);
		border-bottom: 1px solid var(--bg-border);
	}

	.modal-header h3 {
		font-size: var(--text-lg);
	}

	.close-btn {
		background: none;
		border: none;
		color: var(--text-muted);
		font-size: var(--text-lg);
		cursor: pointer;
		padding: 4px;
	}

	.close-btn:hover {
		color: var(--text-primary);
	}

	.modal-body {
		padding: var(--space-lg);
	}
</style>
