'use client'

import { createSlice } from '@reduxjs/toolkit'
import {
	registerWithEmail,
	loginWithEmail,
	loginWithGoogle,
	loginAnonymously,
	logout,
} from './auth.thunks'
import {
	clearUserFromStorage,
	saveUserToStorage,
} from '@/utils/save-user-to-storage'

const authSlice = createSlice({
	name: 'auth',
	initialState: {
		user: null,
		loading: true,
		error: null,
	},
	reducers: {
		setUser: (state, action) => {
			state.user = action.payload
			state.loading = false
			saveUserToStorage(action.payload)
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(registerWithEmail.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
				saveUserToStorage(action.payload)
			})
			.addCase(loginWithEmail.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
				saveUserToStorage(action.payload)
			})
			.addCase(loginWithGoogle.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
				saveUserToStorage(action.payload)
			})
			.addCase(loginAnonymously.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
				saveUserToStorage(action.payload)
			})
			.addCase(logout.fulfilled, (state) => {
				state.user = null
				clearUserFromStorage()
			})
			.addMatcher(
				(action) =>
					action.type.startsWith('auth/') && action.type.endsWith('/pending'),
				(state) => {
					state.loading = true
					state.error = null
				},
			)
			.addMatcher(
				(action) =>
					action.type.startsWith('auth/') && action.type.endsWith('/rejected'),
				(state, action) => {
					state.loading = false
					state.error = action.payload
				},
			)
	},
})

export const { setUser } = authSlice.actions
export default authSlice.reducer
