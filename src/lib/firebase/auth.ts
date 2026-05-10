import {
	signInWithPopup,
	signInWithEmailAndPassword,
	createUserWithEmailAndPassword,
	signOut,
	GoogleAuthProvider,
	type User
} from 'firebase/auth';
import { auth } from './config';
import { writable } from 'svelte/store';

const googleProvider = new GoogleAuthProvider();

// Store del usuario
export const user = writable<User | null>(null);
export const authLoading = writable(true);

// Login con Google
export async function loginWithGoogle() {
	try {
		const result = await signInWithPopup(auth, googleProvider);
		return result.user;
	} catch (error: any) {
		console.error('Error en login con Google:', error.message);
		throw error;
	}
}

// Login con email/password
export async function loginWithEmail(email: string, password: string) {
	try {
		const result = await signInWithEmailAndPassword(auth, email, password);
		return result.user;
	} catch (error: any) {
		console.error('Error en login con email:', error.message);
		throw error;
	}
}

// Registro con email/password
export async function registerWithEmail(email: string, password: string) {
	try {
		const result = await createUserWithEmailAndPassword(auth, email, password);
		return result.user;
	} catch (error: any) {
		console.error('Error en registro:', error.message);
		throw error;
	}
}

// Logout
export async function logout() {
	try {
		await signOut(auth);
		user.set(null);
	} catch (error: any) {
		console.error('Error en logout:', error.message);
		throw error;
	}
}
