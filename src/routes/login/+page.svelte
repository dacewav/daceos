<script lang="ts">
	import { loginWithGoogle, loginWithEmail, registerWithEmail } from '$lib/firebase/auth';
	import Button from '$lib/components/ui/Button.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import { Gamepad2 } from 'lucide-svelte';

	let mode = $state<'login' | 'register'>('login');
	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleGoogle() {
		loading = true;
		error = '';
		try {
			await loginWithGoogle();
		} catch (e: any) {
			error = e.message || 'Error al iniciar sesión con Google';
		} finally {
			loading = false;
		}
	}

	async function handleEmail() {
		loading = true;
		error = '';
		try {
			if (mode === 'login') {
				await loginWithEmail(email, password);
			} else {
				await registerWithEmail(email, password);
			}
		} catch (e: any) {
			error = e.message || 'Error al iniciar sesión';
		} finally {
			loading = false;
		}
	}
</script>

<div class="login-page">
	<div class="login-container animate-fade-in">
		<div class="login-header">
			<span class="login-logo">🎮</span>
			<h1 class="mono">DACE.OS</h1>
			<p class="login-subtitle">Tu ecosistema personal</p>
		</div>

		<Card variant="elevated" padding="lg">
			<div class="login-form">
				<!-- Google button -->
				<Button variant="secondary" size="lg" onclick={handleGoogle} {loading}>
					<svg width="18" height="18" viewBox="0 0 24 24">
						<path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
						<path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
						<path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
						<path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
					</svg>
					Continuar con Google
				</Button>

				<div class="divider">
					<span>o</span>
				</div>

				<!-- Email form -->
				<form onsubmit={(e) => { e.preventDefault(); handleEmail(); }}>
					<div class="field">
						<label for="email" class="field-label mono">Email</label>
						<input
							id="email"
							type="email"
							bind:value={email}
							placeholder="dace@email.com"
							required
						/>
					</div>

					<div class="field">
						<label for="password" class="field-label mono">Password</label>
						<input
							id="password"
							type="password"
							bind:value={password}
							placeholder="••••••••"
							required
							minlength="6"
						/>
					</div>

					{#if error}
						<p class="error-text">{error}</p>
					{/if}

					<Button variant="primary" size="lg" {loading}>
						{mode === 'login' ? 'Entrar' : 'Crear cuenta'}
					</Button>
				</form>

				<button class="toggle-mode" onclick={() => (mode = mode === 'login' ? 'register' : 'login')}>
					{mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Entra'}
				</button>
			</div>
		</Card>
	</div>
</div>

<style>
	.login-page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-md);
		background: var(--bg-base);
	}

	.login-container {
		width: 100%;
		max-width: 400px;
	}

	.login-header {
		text-align: center;
		margin-bottom: var(--space-xl);
	}

	.login-logo {
		font-size: 48px;
		display: block;
		margin-bottom: var(--space-sm);
	}

	.login-header h1 {
		font-size: var(--text-3xl);
		color: var(--accent-bright);
		letter-spacing: 4px;
		margin-bottom: var(--space-xs);
	}

	.login-subtitle {
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.login-form {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.divider {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		color: var(--text-muted);
		font-size: var(--text-sm);
	}

	.divider::before,
	.divider::after {
		content: '';
		flex: 1;
		height: 1px;
		background: var(--bg-border);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.field-label {
		font-size: var(--text-xs);
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	input {
		background: var(--bg-base);
		border: 1px solid var(--bg-border);
		border-radius: 4px;
		padding: 10px 14px;
		color: var(--text-primary);
		font-family: var(--font-body);
		font-size: var(--text-base);
		transition: border-color 0.15s;
	}

	input:focus {
		outline: none;
		border-color: var(--accent);
	}

	input::placeholder {
		color: var(--text-muted);
	}

	.error-text {
		color: var(--danger);
		font-size: var(--text-sm);
		text-align: center;
	}

	.toggle-mode {
		background: none;
		border: none;
		color: var(--text-muted);
		font-size: var(--text-sm);
		cursor: pointer;
		text-align: center;
		padding: var(--space-sm);
	}

	.toggle-mode:hover {
		color: var(--accent-bright);
	}
</style>
