<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { Trophy } from 'lucide-svelte';

	let achievements = [
		{ id: '1', name: 'Primer Día', desc: 'Completar tu primer hábito', icon: '🌱', xp: 25, unlocked: true, category: 'rachas' },
		{ id: '2', name: '7 días de fuego', desc: 'Racha de 7 días', icon: '🔥', xp: 50, unlocked: true, category: 'rachas' },
		{ id: '3', name: '30 días imparable', desc: 'Racha de 30 días', icon: '💎', xp: 150, unlocked: false, category: 'rachas' },
		{ id: '4', name: 'Madrugador', desc: 'Check-in antes de las 8am', icon: '🌅', xp: 25, unlocked: true, category: 'especiales' },
		{ id: '5', name: 'Polímata', desc: 'Subir XP en 5 stats en 1 día', icon: '🧠', xp: 100, unlocked: false, category: 'especiales' },
		{ id: '6', name: 'Nivel 5', desc: 'Alcanzar nivel 5 en cualquier stat', icon: '⚔️', xp: 50, unlocked: false, category: 'stats' },
		{ id: '7', name: 'Beat Maker', desc: 'Terminar 10 beats', icon: '🎵', xp: 75, unlocked: false, category: 'especiales' }
	];

	let unlockedCount = $derived(achievements.filter(a => a.unlocked).length);
</script>

<svelte:head>
	<title>Logros — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Logros</h1>
			<p class="subtitle">{unlockedCount}/{achievements.length} desbloqueados</p>
		</div>
		<Badge variant="accent"><Trophy size={12} /> {unlockedCount} badges</Badge>
	</div>

	<div class="achievements-grid">
		{#each achievements as ach}
			<Card variant={ach.unlocked ? 'default' : 'elevated'}>
				<div class="ach-card" class:locked={!ach.unlocked}>
					<span class="ach-icon">{ach.icon}</span>
					<div class="ach-info">
						<span class="ach-name">{ach.name}</span>
						<span class="ach-desc">{ach.desc}</span>
					</div>
					<div class="ach-reward">
						{#if ach.unlocked}
							<Badge variant="success">✓ {ach.xp} XP</Badge>
						{:else}
							<Badge variant="default">🔒 {ach.xp} XP</Badge>
						{/if}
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

	.achievements-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: var(--space-md);
	}

	.ach-card {
		display: flex;
		align-items: center;
		gap: var(--space-md);
	}

	.ach-card.locked {
		opacity: 0.5;
	}

	.ach-icon {
		font-size: 28px;
		flex-shrink: 0;
	}

	.ach-info {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.ach-name {
		font-weight: 600;
	}

	.ach-desc {
		font-size: var(--text-sm);
		color: var(--text-muted);
	}
</style>
