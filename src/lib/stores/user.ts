import { writable } from 'svelte/store';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '$lib/firebase/config';

export const user = writable<User | null>(null);
export const authLoading = writable(true);
export const isAuthenticated = writable(false);

// Inicializar listener de auth
export function initAuth() {
	onAuthStateChanged(auth, (firebaseUser) => {
		user.set(firebaseUser);
		isAuthenticated.set(!!firebaseUser);
		authLoading.set(false);
	});
}
