<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { user, authLoading } from '$lib/stores/user';

	onMount(() => {
		if (!$authLoading) {
			if ($user) {
				goto('/dashboard');
			} else {
				goto('/login');
			}
		}
	});

	// Watch for auth changes
	$effect(() => {
		if (!$authLoading) {
			if ($user) {
				goto('/dashboard');
			} else {
				goto('/login');
			}
		}
	});
</script>

<div class="redirect-screen">
	<p class="mono">Cargando...</p>
</div>

<style>
	.redirect-screen {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		color: var(--text-muted);
	}
</style>
