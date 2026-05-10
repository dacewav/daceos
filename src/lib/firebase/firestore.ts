import {
	collection,
	doc,
	getDoc,
	setDoc,
	updateDoc,
	deleteDoc,
	getDocs,
	query,
	where,
	orderBy,
	limit,
	onSnapshot,
	serverTimestamp,
	type DocumentReference,
	type CollectionReference
} from 'firebase/firestore';
import { db } from './config';

// Helper: obtener referencia a subcollección del usuario
export function userCollection(userId: string, collectionName: string) {
	return collection(db, collectionName, userId, 'items') as CollectionReference;
}

// Helper: obtener referencia a documento del usuario
export function userDoc(userId: string, collectionName: string, docId: string) {
	return doc(db, collectionName, userId, 'items', docId) as DocumentReference;
}

// Helper: documento raíz del usuario
export function userProfileDoc(userId: string) {
	return doc(db, 'users', userId);
}

// Re-export de Firestore para uso directo
export {
	getDoc,
	setDoc,
	updateDoc,
	deleteDoc,
	getDocs,
	query,
	where,
	orderBy,
	limit,
	onSnapshot,
	serverTimestamp
};
