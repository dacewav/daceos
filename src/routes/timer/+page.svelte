<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import { Timer } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Timer — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Timer / Pomodoro</h1>
			<p class="subtitle">Sesiones de focus</p>
		</div>
	</div>
	<Card variant="elevated" padding="lg">
		<div class="empty-state">
			<Timer size={32} />
			<p>Próximamente — Pomodoro timer</p>
		</div>
	</Card>
</div>

<style>
	.page { display: flex; flex-direction: column; gap: var(--space-lg); }
	.page-header h1 { font-size: var(--text-2xl); margin-bottom: 4px; }
	.subtitle { color: var(--text-muted); font-size: var(--text-sm); }
	.empty-state { display: flex; flex-direction: column; align-items: center; gap: var(--space-md); padding: var(--space-2xl); color: var(--text-muted); }
</style>
