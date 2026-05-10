<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { Settings as SettingsIcon, User, Palette, Bell, Database, Moon } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Settings — DACE.OS</title>
</svelte:head>

<div class="page animate-fade-in">
	<div class="page-header">
		<div>
			<h1>Settings</h1>
			<p class="subtitle">Personaliza tu OS</p>
		</div>
	</div>

	<div class="settings-grid">
		<Card>
			<div class="setting-item">
				<User size={20} />
				<div class="setting-info">
					<span class="setting-name">Perfil</span>
					<span class="setting-desc">Nombre, avatar, bio</span>
				</div>
				<Button variant="ghost" size="sm">Editar</Button>
			</div>
		</Card>

		<Card>
			<div class="setting-item">
				<Palette size={20} />
				<div class="setting-info">
					<span class="setting-name">Apariencia</span>
					<span class="setting-desc">Tema, color accent, paleta</span>
				</div>
				<Button variant="ghost" size="sm">Cambiar</Button>
			</div>
		</Card>

		<Card>
			<div class="setting-item">
				<Bell size={20} />
				<div class="setting-info">
					<span class="setting-name">Notificaciones</span>
					<span class="setting-desc">Recordatorios de check-in</span>
				</div>
				<Button variant="ghost" size="sm">Configurar</Button>
			</div>
		</Card>

		<Card>
			<div class="setting-item">
				<Database size={20} />
				<div class="setting-info">
					<span class="setting-name">Exportar datos</span>
					<span class="setting-desc">Descargar JSON de todo</span>
				</div>
				<Button variant="ghost" size="sm">Exportar</Button>
			</div>
		</Card>

		<Card>
			<div class="setting-item">
				<Moon size={20} />
				<div class="setting-info">
					<span class="setting-name">Stats personalizadas</span>
					<span class="setting-desc">Agregar, renombrar, cambiar iconos</span>
				</div>
				<Button variant="ghost" size="sm">Gestionar</Button>
			</div>
		</Card>
	</div>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.page-header h1 {
		font-size: var(--text-2xl);
		margin-bottom: 4px;
	}

	.subtitle {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.settings-grid {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.setting-item {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		color: var(--text-secondary);
	}

	.setting-info {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.setting-name {
		font-weight: 600;
		color: var(--text-primary);
	}

	.setting-desc {
		font-size: var(--text-sm);
		color: var(--text-muted);
	}
</style>
