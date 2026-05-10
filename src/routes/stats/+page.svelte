<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import ProgressBar from '$lib/components/ui/ProgressBar.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import { levelFromXP, xpForLevel, levelProgress } from '$lib/utils/xp';

	let stats = [
		{ name: 'Música', icon: '🎵', color: 'var(--stat-music)', xp: 180, level: levelFromXP(180) },
		{ name: 'Arte', icon: '🎨', color: 'var(--stat-art)', xp: 45, level: levelFromXP(45) },
		{ name: 'Cuerpo', icon: '💪', color: 'var(--stat-body)', xp: 120, level: levelFromXP(120) },
		{ name: 'Mente', icon: '🧠', color: 'var(--stat-mind)', xp: 200, level: levelFromXP(200) },
		{ name: 'Escritura', icon: '✍️', color: 'var(--stat-writing)', xp: 60, level: levelFromXP(60) },
		{ name: 'Hábitos', icon: '🌱', color: 'var(--stat-habits)', xp: 300, level: levelFromXP(300) },
		{ name: 'Focus', icon: '🎯', color: 'var(--stat-focus)', xp: 90, level: levelFromXP(90) }
	];

	let totalXP = stats.reduce((sum, s) => sum + s.xp, 0);
	let globalLevel = levelFromXP(totalXP);
</script>

<svelte:head>
	<title>Stats RPG — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Stats RPG</h1>
			<p class="subtitle">Tu personaje — nivel global: {globalLevel}</p>
		</div>
		<Badge variant="accent">{totalXP} XP total</Badge>
	</div>

	<!-- Radar chart placeholder -->
	<Card padding="lg">
		<div class="radar-placeholder">
			<p class="mono" style="color: var(--text-muted)">[ Radar Chart — próximamente ]</p>
		</div>
	</Card>

	<!-- Stats grid -->
	<div class="stats-grid">
		{#each stats as stat}
			<Card>
				<div class="stat-card">
					<div class="stat-header">
						<span class="stat-icon">{stat.icon}</span>
						<span class="stat-name">{stat.name}</span>
						<Badge variant="default">Nv. {stat.level}</Badge>
					</div>
					<ProgressBar value={levelProgress(stat.xp)} max={100} color={stat.color} height={6} />
					<div class="stat-footer">
						<span class="stat-xp mono">{stat.xp} XP</span>
						<span class="stat-next mono">→ {xpForLevel(stat.level + 1)} XP</span>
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

	.radar-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 200px;
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: var(--space-md);
	}

	.stat-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.stat-header {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.stat-icon {
		font-size: 20px;
	}

	.stat-name {
		flex: 1;
		font-weight: 600;
	}

	.stat-footer {
		display: flex;
		justify-content: space-between;
		font-size: var(--text-xs);
	}

	.stat-xp {
		color: var(--text-secondary);
	}

	.stat-next {
		color: var(--text-muted);
	}
</style>
