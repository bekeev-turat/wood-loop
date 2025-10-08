'use client'

import { createAsyncThunk } from '@reduxjs/toolkit'
import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
	signInWithPopup,
	signInAnonymously,
	signOut,
	updateProfile,
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { authClient, db, googleProvider } from '@/lib/firebase'

// Вспомогательная функция для безопасного объекта пользователя
const serializeUser = (user) => ({
	uid: user.uid,
	email: user.email || null,
	displayName: user.displayName || null,
	photoURL: user.photoURL || null,
	isAnonymous: user.isAnonymous || false,
})

// регистрация по email
export const registerWithEmail = createAsyncThunk(
	'auth/registerWithEmail',
	async ({ email, password, name }, { rejectWithValue }) => {
		try {
			const { user } = await createUserWithEmailAndPassword(
				authClient,
				email,
				password,
			)
			await updateProfile(user, { displayName: name })
			await setDoc(doc(db, 'users', user.uid), {
				name,
				email,
				createdAt: new Date(),
			})
			const token = await user.getIdToken()
			await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token }),
			})

			return serializeUser(user)
		} catch (err) {
			return rejectWithValue(err.message)
		}
	},
)

// вход по email
export const loginWithEmail = createAsyncThunk(
	'auth/loginWithEmail',
	async ({ email, password }, { rejectWithValue }) => {
		try {
			const { user } = await signInWithEmailAndPassword(
				authClient,
				email,
				password,
			)
			const token = await user.getIdToken()
			await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token }),
			})

			return serializeUser(user)
		} catch (err) {
			return rejectWithValue(err.message)
		}
	},
)

// вход через Google
export const loginWithGoogle = createAsyncThunk(
	'auth/loginWithGoogle',
	async (_, { rejectWithValue }) => {
		try {
			const { user } = await signInWithPopup(authClient, googleProvider)
			await setDoc(
				doc(db, 'users', user.uid),
				{
					name: user.displayName,
					email: user.email,
					photoURL: user.photoURL,
					createdAt: new Date(),
				},
				{ merge: true },
			)
			const token = await user.getIdToken()
			await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token }),
			})

			return serializeUser(user)
		} catch (err) {
			return rejectWithValue(err.message)
		}
	},
)

// анонимный вход
export const loginAnonymously = createAsyncThunk(
	'auth/loginAnonymously',
	async (_, { rejectWithValue }) => {
		try {
			const { user } = await signInAnonymously(authClient)
			await setDoc(doc(db, 'users', user.uid), {
				isAnonymous: true,
				createdAt: new Date(),
			})
			return serializeUser(user)
		} catch (err) {
			return rejectWithValue(err.message)
		}
	},
)

// выход
export const logout = createAsyncThunk('auth/logout', async () => {
	await signOut(authClient)
	await fetch('/api/auth/logout', { method: 'POST' })
})
