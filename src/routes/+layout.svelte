<script lang="ts">
	import '../app.css';
	import { page } from '$app/stores';
	import { initAuth, user, authLoading } from '$lib/stores/user';
	import { onMount } from 'svelte';
	import {
		LayoutDashboard,
		Repeat2,
		BarChart3,
		Trophy,
		StickyNote,
		Image,
		Settings,
		LogOut,
		Menu,
		X,
		Gamepad2
	} from 'lucide-svelte';
	import ProgressBar from '$lib/components/ui/ProgressBar.svelte';
	import { levelFromXP, levelProgress, xpToNextLevel } from '$lib/utils/xp';
	import { levelEmoji } from '$lib/utils/format';

	let { children } = $props();

	let sidebarOpen = $state(true);
	let mobileMenuOpen = $state(false);

	onMount(() => {
		initAuth();
	});

	const navItems = [
		{ href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
		{ href: '/habits', label: 'Hábitos', icon: Repeat2 },
		{ href: '/stats', label: 'Stats RPG', icon: BarChart3 },
		{ href: '/achievements', label: 'Logros', icon: Trophy },
		{ href: '/notes', label: 'Notas', icon: StickyNote },
		{ href: '/media', label: 'Media', icon: Image },
		{ href: '/settings', label: 'Settings', icon: Settings }
	];

	// Mock XP — se conectará a Firebase después
	let totalXP = 420;
	let currentLevel = levelFromXP(totalXP);
	let progress = levelProgress(totalXP);
</script>

{#if $authLoading}
	<div class="loading-screen">
		<div class="loading-content animate-fade-in">
			<span class="loading-logo">🎮</span>
			<p class="loading-text mono">DACE.OS</p>
			<div class="loading-bar">
				<div class="loading-bar-fill"></div>
			</div>
		</div>
	</div>
{:else if $user}
	<div class="app" class:sidebar-collapsed={!sidebarOpen}>
		<!-- Mobile overlay -->
		{#if mobileMenuOpen}
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div class="mobile-overlay" onclick={() => (mobileMenuOpen = false)}></div>
		{/if}

		<!-- Sidebar -->
		<aside class="sidebar" class:open={mobileMenuOpen}>
			<div class="sidebar-header">
				{#if sidebarOpen}
					<div class="logo animate-fade-in">
						<span class="logo-icon">🎮</span>
						<span class="logo-text mono">DACE.OS</span>
					</div>
				{:else}
					<span class="logo-icon-mini">🎮</span>
				{/if}
				<button class="sidebar-toggle" onclick={() => (sidebarOpen = !sidebarOpen)}>
					{#if sidebarOpen}
						<X size={16} />
					{:else}
						<Menu size={16} />
					{/if}
				</button>
			</div>

			<nav class="sidebar-nav">
				{#each navItems as item}
					{@const Icon = item.icon}
					{@const active = $page.url.pathname.startsWith(item.href)}
					<a
						href={item.href}
						class="nav-link"
						class:active
						title={item.label}
						onclick={() => (mobileMenuOpen = false)}
					>
						<Icon size={18} />
						{#if sidebarOpen}
							<span class="nav-label">{item.label}</span>
						{/if}
						{#if active}
							<span class="active-indicator"></span>
						{/if}
					</a>
				{/each}
			</nav>

			<div class="sidebar-footer">
				{#if sidebarOpen}
					<div class="user-level">
						<span class="level-badge mono">{levelEmoji(currentLevel)} Nv.{currentLevel}</span>
						<ProgressBar value={progress} max={100} height={4} />
						<span class="xp-info mono">{totalXP} XP</span>
					</div>
					<div class="user-info">
						{#if $user.photoURL}
							<img src={$user.photoURL} alt="Avatar" class="user-avatar" />
						{:else}
							<div class="user-avatar-placeholder mono">
								{($user.displayName || $user.email || '?')[0].toUpperCase()}
							</div>
						{/if}
						<span class="user-name">{$user.displayName || $user.email}</span>
					</div>
				{/if}
			</div>
		</aside>

		<!-- Main content -->
		<main class="main">
			<!-- Top bar (mobile) -->
			<div class="topbar">
				<button class="mobile-menu-btn" onclick={() => (mobileMenuOpen = !mobileMenuOpen)}>
					<Menu size={20} />
				</button>
				<span class="topbar-title mono">DACE.OS</span>
				<div class="topbar-level mono">
					{levelEmoji(currentLevel)} Nv.{currentLevel}
				</div>
			</div>

			<div class="content">
				{@render children()}
			</div>
		</main>
	</div>
{:else}
	<!-- Login screen -->
	<div class="login-screen">
		{@render children()}
	</div>
{/if}

<style>
	/* ========== Loading Screen ========== */
	.loading-screen {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		background: var(--bg-base);
	}

	.loading-content {
		text-align: center;
	}

	.loading-logo {
		font-size: 48px;
		display: block;
		margin-bottom: var(--space-md);
	}

	.loading-text {
		font-size: var(--text-xl);
		color: var(--accent-bright);
		letter-spacing: 4px;
		margin-bottom: var(--space-lg);
	}

	.loading-bar {
		width: 120px;
		height: 4px;
		background: var(--bg-border);
		border-radius: 2px;
		margin: 0 auto;
		overflow: hidden;
	}

	.loading-bar-fill {
		width: 100%;
		height: 100%;
		background: var(--accent);
		animation: loading-sweep 1.2s ease-in-out infinite;
	}

	@keyframes loading-sweep {
		0% { transform: translateX(-100%); }
		100% { transform: translateX(100%); }
	}

	/* ========== App Layout ========== */
	.app {
		display: grid;
		grid-template-columns: var(--sidebar-width) 1fr;
		min-height: 100vh;
		transition: grid-template-columns 0.2s ease;
	}

	.app.sidebar-collapsed {
		grid-template-columns: var(--sidebar-collapsed) 1fr;
	}

	/* ========== Sidebar ========== */
	.sidebar {
		background: var(--bg-surface);
		border-right: 1px solid var(--bg-border);
		display: flex;
		flex-direction: column;
		position: sticky;
		top: 0;
		height: 100vh;
		overflow-y: auto;
		z-index: 100;
	}

	.sidebar-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-md);
		border-bottom: 1px solid var(--bg-border);
		min-height: var(--topbar-height);
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.logo-icon {
		font-size: 24px;
	}

	.logo-icon-mini {
		font-size: 24px;
		display: block;
		text-align: center;
		width: 100%;
	}

	.logo-text {
		font-size: var(--text-lg);
		font-weight: 700;
		color: var(--accent-bright);
		letter-spacing: 2px;
	}

	.sidebar-toggle {
		background: none;
		border: none;
		color: var(--text-muted);
		cursor: pointer;
		padding: 4px;
		display: flex;
		align-items: center;
		border-radius: 4px;
		transition: color 0.15s;
	}

	.sidebar-toggle:hover {
		color: var(--text-primary);
	}

	/* ========== Navigation ========== */
	.sidebar-nav {
		flex: 1;
		padding: var(--space-sm);
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.nav-link {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: 10px 12px;
		color: var(--text-secondary);
		border-radius: 4px;
		transition: all 0.15s;
		position: relative;
		text-decoration: none;
		font-size: var(--text-sm);
		font-weight: 500;
	}

	.nav-link:hover {
		color: var(--text-primary);
		background: var(--bg-elevated);
	}

	.nav-link.active {
		color: var(--accent-bright);
		background: var(--accent-dim);
	}

	.active-indicator {
		position: absolute;
		left: 0;
		top: 50%;
		transform: translateY(-50%);
		width: 3px;
		height: 60%;
		background: var(--accent);
		border-radius: 0 2px 2px 0;
	}

	/* ========== Sidebar Footer ========== */
	.sidebar-footer {
		padding: var(--space-md);
		border-top: 1px solid var(--bg-border);
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.user-level {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.level-badge {
		font-size: var(--text-sm);
		font-weight: 700;
		color: var(--accent-bright);
	}

	.xp-info {
		font-size: var(--text-xs);
		color: var(--text-muted);
	}

	.user-info {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.user-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		object-fit: cover;
	}

	.user-avatar-placeholder {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--accent-dim);
		color: var(--accent-bright);
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: var(--text-sm);
	}

	.user-name {
		font-size: var(--text-sm);
		color: var(--text-secondary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* ========== Main ========== */
	.main {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.topbar {
		display: none;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-sm) var(--space-md);
		background: var(--bg-surface);
		border-bottom: 1px solid var(--bg-border);
		position: sticky;
		top: 0;
		z-index: 50;
	}

	.topbar-title {
		font-weight: 700;
		color: var(--accent-bright);
		letter-spacing: 2px;
	}

	.topbar-level {
		font-size: var(--text-sm);
		color: var(--accent-bright);
	}

	.mobile-menu-btn {
		background: none;
		border: none;
		color: var(--text-secondary);
		cursor: pointer;
		padding: 4px;
	}

	.content {
		flex: 1;
		padding: var(--space-xl);
		max-width: 1200px;
		width: 100%;
	}

	/* ========== Mobile Overlay ========== */
	.mobile-overlay {
		display: none;
	}

	/* ========== Login Screen ========== */
	.login-screen {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* ========== Responsive ========== */
	@media (max-width: 768px) {
		.app {
			grid-template-columns: 1fr;
		}

		.app.sidebar-collapsed {
			grid-template-columns: 1fr;
		}

		.sidebar {
			position: fixed;
			left: -260px;
			top: 0;
			width: 260px;
			transition: left 0.2s ease;
		}

		.sidebar.open {
			left: 0;
		}

		.sidebar-toggle {
			display: none;
		}

		.topbar {
			display: flex;
		}

		.mobile-overlay {
			display: block;
			position: fixed;
			inset: 0;
			background: rgba(0, 0, 0, 0.5);
			z-index: 99;
		}

		.content {
			padding: var(--space-md);
		}
	}
</style>
