<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import ProgressBar from '$lib/components/ui/ProgressBar.svelte';
	import { levelFromXP, levelProgress } from '$lib/utils/xp';
	import { levelEmoji } from '$lib/utils/format';
	import {
		Repeat2,
		BarChart3,
		Trophy,
		Flame,
		StickyNote,
		Image,
		Clock
	} from 'lucide-svelte';

	// Mock data — se conectará a Firebase
	let totalXP = 420;
	let currentLevel = levelFromXP(totalXP);
	let progress = levelProgress(totalXP);

	let todayHabits = { done: 3, total: 5 };
	let streak = 7;
	let recentAchievements = [
		{ name: 'Primera Semana', icon: '🔥', xp: 50 },
		{ name: 'Madrugador', icon: '🌅', xp: 25 }
	];
	let weeklyStats = [
		{ day: 'Lun', xp: 45 },
		{ day: 'Mar', xp: 30 },
		{ day: 'Mié', xp: 60 },
		{ day: 'Jue', xp: 20 },
		{ day: 'Vie', xp: 55 },
		{ day: 'Sáb', xp: 40 },
		{ day: 'Dom', xp: 0 }
	];

	let maxXP = Math.max(...weeklyStats.map(s => s.xp), 1);
</script>

<svelte:head>
	<title>Dashboard — DACE.OS</title>
</svelte:head>

<div class="dashboard animate-fade-in">
	<!-- Header -->
	<div class="dash-header">
		<div>
			<h1>Dashboard</h1>
			<p class="subtitle">Tu HQ personal</p>
		</div>
		<div class="level-display">
			<span class="level-icon">{levelEmoji(currentLevel)}</span>
			<div class="level-info">
				<span class="level-number mono">Nv. {currentLevel}</span>
				<span class="xp-total mono">{totalXP} XP total</span>
			</div>
		</div>
	</div>

	<!-- XP Bar global -->
	<Card padding="md">
		<div class="xp-section">
			<div class="xp-header">
				<span class="mono">Progreso de nivel</span>
				<span class="mono xp-pct">{progress}%</span>
			</div>
			<ProgressBar value={progress} max={100} height={10} animated />
		</div>
	</Card>

	<!-- Grid principal -->
	<div class="grid-2">
		<!-- Hábitos de hoy -->
		<Card>
			<div class="section-header">
				<Repeat2 size={18} />
				<h3>Hábitos de hoy</h3>
			</div>
			<div class="habit-summary">
				<span class="big-number mono">{todayHabits.done}</span>
				<span class="divider-slash">/</span>
				<span class="total-number mono">{todayHabits.total}</span>
				<span class="label">completados</span>
			</div>
			<div class="habit-bar">
				<ProgressBar value={todayHabits.done} max={todayHabits.total} color="var(--success)" height={6} />
			</div>
		</Card>

		<!-- Racha -->
		<Card>
			<div class="section-header">
				<Flame size={18} />
				<h3>Racha activa</h3>
			</div>
			<div class="streak-display">
				<span class="streak-fire animate-fire">🔥</span>
				<span class="streak-number mono">{streak}</span>
				<span class="streak-label">días seguidos</span>
			</div>
		</Card>
	</div>

	<div class="grid-2">
		<!-- Weekly XP chart -->
		<Card>
			<div class="section-header">
				<BarChart3 size={18} />
				<h3>XP esta semana</h3>
			</div>
			<div class="mini-chart">
				{#each weeklyStats as stat}
					<div class="chart-col">
						<div class="chart-bar-wrap">
							<div
								class="chart-bar"
								style="height: {(stat.xp / maxXP) * 100}%"
							></div>
						</div>
						<span class="chart-label mono">{stat.day}</span>
					</div>
				{/each}
			</div>
		</Card>

		<!-- Logros recientes -->
		<Card>
			<div class="section-header">
				<Trophy size={18} />
				<h3>Logros recientes</h3>
			</div>
			<div class="achievements-list">
				{#each recentAchievements as ach}
					<div class="achievement-row">
						<span class="ach-icon">{ach.icon}</span>
						<span class="ach-name">{ach.name}</span>
						<Badge variant="accent">+{ach.xp} XP</Badge>
					</div>
				{:else}
					<p class="empty-text">Aún no hay logros. ¡Sigue así!</p>
				{/each}
			</div>
		</Card>
	</div>

	<!-- Quick links -->
	<div class="quick-links">
		<a href="/habits" class="quick-link">
			<Repeat2 size={16} />
			<span>Hábitos</span>
		</a>
		<a href="/stats" class="quick-link">
			<BarChart3 size={16} />
			<span>Stats</span>
		</a>
		<a href="/notes" class="quick-link">
			<StickyNote size={16} />
			<span>Notas</span>
		</a>
		<a href="/media" class="quick-link">
			<Image size={16} />
			<span>Media</span>
		</a>
	</div>
</div>

<style>
	.dashboard {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.dash-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	.dash-header h1 {
		font-size: var(--text-2xl);
		margin-bottom: 4px;
	}

	.subtitle {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.level-display {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		background: var(--bg-surface);
		padding: var(--space-sm) var(--space-md);
		border-radius: 4px;
		border: 1px solid var(--bg-border);
	}

	.level-icon {
		font-size: 24px;
	}

	.level-info {
		display: flex;
		flex-direction: column;
	}

	.level-number {
		font-size: var(--text-lg);
		font-weight: 700;
		color: var(--accent-bright);
	}

	.xp-total {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}

	.xp-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.xp-header {
		display: flex;
		justify-content: space-between;
		font-size: var(--text-sm);
		color: var(--text-secondary);
	}

	.xp-pct {
		color: var(--accent-bright);
		font-weight: 700;
	}

	/* Grid */
	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-md);
	}

	.section-header {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		margin-bottom: var(--space-md);
		color: var(--text-secondary);
	}

	.section-header h3 {
		font-size: var(--text-base);
		font-weight: 600;
	}

	/* Habits */
	.habit-summary {
		display: flex;
		align-items: baseline;
		gap: 4px;
		margin-bottom: var(--space-sm);
	}

	.big-number {
		font-size: var(--text-3xl);
		font-weight: 700;
		color: var(--success);
	}

	.divider-slash {
		color: var(--text-muted);
		font-size: var(--text-xl);
	}

	.total-number {
		font-size: var(--text-xl);
		color: var(--text-secondary);
	}

	.label {
		font-size: var(--text-sm);
		color: var(--text-muted);
		margin-left: 4px;
	}

	/* Streak */
	.streak-display {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.streak-fire {
		font-size: 32px;
	}

	.streak-number {
		font-size: var(--text-3xl);
		font-weight: 700;
		color: var(--warning);
	}

	.streak-label {
		font-size: var(--text-sm);
		color: var(--text-muted);
	}

	/* Mini chart */
	.mini-chart {
		display: flex;
		align-items: flex-end;
		gap: var(--space-sm);
		height: 100px;
	}

	.chart-col {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		height: 100%;
	}

	.chart-bar-wrap {
		flex: 1;
		width: 100%;
		display: flex;
		align-items: flex-end;
	}

	.chart-bar {
		width: 100%;
		background: var(--accent);
		border-radius: 2px 2px 0 0;
		min-height: 2px;
		transition: height 0.3s ease;
	}

	.chart-label {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}

	/* Achievements */
	.achievements-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.achievement-row {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-sm);
		background: var(--bg-base);
		border-radius: 4px;
	}

	.ach-icon {
		font-size: 20px;
	}

	.ach-name {
		flex: 1;
		font-size: var(--text-sm);
	}

	.empty-text {
		color: var(--text-muted);
		font-size: var(--text-sm);
		text-align: center;
		padding: var(--space-lg);
	}

	/* Quick links */
	.quick-links {
		display: flex;
		gap: var(--space-sm);
	}

	.quick-link {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		padding: var(--space-sm) var(--space-md);
		background: var(--bg-surface);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		color: var(--text-secondary);
		font-size: var(--text-sm);
		transition: all 0.15s;
		text-decoration: none;
	}

	.quick-link:hover {
		border-color: var(--accent-dim);
		color: var(--accent-bright);
	}

	@media (max-width: 768px) {
		.grid-2 {
			grid-template-columns: 1fr;
		}

		.dash-header {
			flex-direction: column;
			gap: var(--space-md);
		}

		.quick-links {
			flex-wrap: wrap;
		}
	}
</style>
