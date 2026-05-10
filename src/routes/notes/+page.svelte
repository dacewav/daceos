<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { Plus, StickyNote, Pin, Search } from 'lucide-svelte';

	let notes = [
		{ id: '1', title: 'Idea: sample pack lo-fi', tags: ['música', 'idea'], pinned: true, preview: 'Hacer un sample pack con texturas de Puebla...', date: '2026-05-10' },
		{ id: '2', title: 'Notas de producción — mezcla', tags: ['música', 'técnico'], pinned: false, preview: 'Tips de mezcla: ecuización del kick a 60Hz...', date: '2026-05-09' },
		{ id: '3', title: 'Reflexión semanal', tags: ['journal'], pinned: false, preview: 'Esta semana fue intensa pero productiva...', date: '2026-05-08' }
	];
</script>

<svelte:head>
	<title>Notas — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Notas</h1>
			<p class="subtitle">Tu segundo cerebro</p>
		</div>
		<Button variant="primary" size="sm">
			<Plus size={16} />
			Nueva nota
		</Button>
	</div>

	<!-- Search -->
	<div class="search-bar">
		<Search size={16} />
		<input type="text" placeholder="Buscar notas..." />
	</div>

	<!-- Notes list -->
	<div class="notes-list">
		{#each notes as note}
			<Card>
				<div class="note-card">
					{#if note.pinned}
						<Pin size={12} class="pin-icon" />
					{/if}
					<h3 class="note-title">{note.title}</h3>
					<p class="note-preview">{note.preview}</p>
					<div class="note-meta">
						<div class="note-tags">
							{#each note.tags as tag}
								<Badge variant="default">{tag}</Badge>
							{/each}
						</div>
						<span class="note-date mono">{note.date}</span>
					</div>
				</div>
			</Card>
		{/each}
	</div>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.page-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	.page-header h1 {
		font-size: var(--text-2xl);
		margin-bottom: 4px;
	}

	.subtitle {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.search-bar {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		background: var(--bg-surface);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		padding: var(--space-sm) var(--space-md);
		color: var(--text-muted);
	}

	.search-bar input {
		flex: 1;
		background: none;
		border: none;
		color: var(--text-primary);
		font-family: var(--font-body);
		font-size: var(--text-base);
		outline: none;
	}

	.search-bar input::placeholder {
		color: var(--text-muted);
	}

	.notes-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.note-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.note-title {
		font-size: var(--text-base);
		font-weight: 600;
	}

	.note-preview {
		font-size: var(--text-sm);
		color: var(--text-secondary);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.note-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.note-tags {
		display: flex;
		gap: 4px;
	}

	.note-date {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}
</style>
