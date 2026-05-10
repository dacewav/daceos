<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { Plus, Repeat2, Flame, Check } from 'lucide-svelte';

	// Mock data
	let habits = [
		{ id: '1', name: 'Ejercicio 30min', category: 'cuerpo', icon: '💪', streak: 7, done: false, xp: 10 },
		{ id: '2', name: 'Producir 1 beat', category: 'música', icon: '🎵', streak: 3, done: false, xp: 10 },
		{ id: '3', name: 'Leer 20 páginas', category: 'mente', icon: '🧠', streak: 12, done: true, xp: 10 },
		{ id: '4', name: 'Meditar 10min', category: 'mente', icon: '🧘', streak: 5, done: false, xp: 10 },
		{ id: '5', name: 'Journaling', category: 'escritura', icon: '✍️', streak: 0, done: false, xp: 10 }
	];

	function toggleHabit(id: string) {
		habits = habits.map(h => h.id === id ? { ...h, done: !h.done } : h);
	}

	let doneCount = $derived(habits.filter(h => h.done).length);
</script>

<svelte:head>
	<title>Hábitos — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Hábitos</h1>
			<p class="subtitle">Tus Daily Quests</p>
		</div>
		<Button variant="primary" size="sm">
			<Plus size={16} />
			Nuevo hábito
		</Button>
	</div>

	<!-- Progress del día -->
	<Card padding="md">
		<div class="day-progress">
			<span class="day-count mono">{doneCount}/{habits.length}</span>
			<span class="day-label">completados hoy</span>
		</div>
	</Card>

	<!-- Lista de hábitos -->
	<div class="habits-list">
		{#each habits as habit}
			<Card>
				<div class="habit-row" class:done={habit.done}>
					<button class="check-btn" class:checked={habit.done} onclick={() => toggleHabit(habit.id)}>
						{#if habit.done}
							<Check size={16} />
						{/if}
					</button>
					<span class="habit-icon">{habit.icon}</span>
					<div class="habit-info">
						<span class="habit-name">{habit.name}</span>
						<span class="habit-cat">{habit.category}</span>
					</div>
					{#if habit.streak > 0}
						<div class="habit-streak">
							<Flame size={14} />
							<span class="mono">{habit.streak}</span>
						</div>
					{/if}
					<Badge variant="accent">+{habit.xp} XP</Badge>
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

	.day-progress {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
	}

	.day-count {
		font-size: var(--text-2xl);
		font-weight: 700;
		color: var(--accent-bright);
	}

	.day-label {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.habits-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.habit-row {
		display: flex;
		align-items: center;
		gap: var(--space-md);
	}

	.habit-row.done {
		opacity: 0.6;
	}

	.check-btn {
		width: 28px;
		height: 28px;
		border: 2px solid var(--bg-border);
		border-radius: 4px;
		background: transparent;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--bg-border);
		transition: all 0.15s;
		flex-shrink: 0;
	}

	.check-btn:hover {
		border-color: var(--accent);
	}

	.check-btn.checked {
		background: var(--accent);
		border-color: var(--accent);
		color: white;
	}

	.habit-icon {
		font-size: 20px;
		flex-shrink: 0;
	}

	.habit-info {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.habit-name {
		font-weight: 500;
	}

	.habit-cat {
		font-size: var(--text-xs);
		color: var(--text-muted);
		text-transform: capitalize;
	}

	.habit-streak {
		display: flex;
		align-items: center;
		gap: 2px;
		color: var(--warning);
	}

	.habit-streak span {
		font-size: var(--text-sm);
		font-weight: 700;
	}
</style>
