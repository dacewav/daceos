<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { Upload, Image, Film, Music, FileArchive } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Media — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Media</h1>
			<p class="subtitle">Tu log multimedia</p>
		</div>
		<Button variant="primary" size="sm">
			<Upload size={16} />
			Subir archivo
		</Button>
	</div>

	<!-- Upload zone -->
	<Card variant="elevated" padding="lg">
		<div class="upload-zone">
			<Upload size={32} />
			<p>Arrastra archivos aquí o haz click</p>
			<span class="upload-hint">Fotos, videos, GIFs, audio, ZIPs — max 100MB</span>
		</div>
	</Card>

	<!-- Category filters -->
	<div class="filters">
		<button class="filter-btn active">Todos</button>
		<button class="filter-btn"><Image size={14} /> Fotos</button>
		<button class="filter-btn"><Film size={14} /> Videos</button>
		<button class="filter-btn"><Music size={14} /> Audio</button>
		<button class="filter-btn"><FileArchive size={14} /> Archivos</button>
	</div>

	<!-- Gallery placeholder -->
	<div class="empty-state">
		<span class="empty-icon">📷</span>
		<p>Aún no hay archivos</p>
		<span class="empty-hint">Sube tu primer archivo para empezar tu log</span>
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

	.upload-zone {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-xl);
		border: 2px dashed var(--bg-border);
		border-radius: 4px;
		color: var(--text-muted);
		cursor: pointer;
		transition: border-color 0.15s;
	}

	.upload-zone:hover {
		border-color: var(--accent-dim);
	}

	.upload-hint {
		font-size: var(--text-xs);
	}

	.filters {
		display: flex;
		gap: var(--space-sm);
		flex-wrap: wrap;
	}

	.filter-btn {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 6px 12px;
		background: var(--bg-surface);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		color: var(--text-secondary);
		font-size: var(--text-sm);
		cursor: pointer;
		transition: all 0.15s;
	}

	.filter-btn:hover,
	.filter-btn.active {
		border-color: var(--accent-dim);
		color: var(--accent-bright);
	}

	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-2xl);
		color: var(--text-muted);
	}

	.empty-icon {
		font-size: 48px;
	}

	.empty-hint {
		font-size: var(--text-sm);
	}
</style>
