'use client'

import { createSlice } from '@reduxjs/toolkit'
import {
	registerWithEmail,
	loginWithEmail,
	loginWithGoogle,
	loginAnonymously,
	logout,
} from './auth.thunks'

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
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(registerWithEmail.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
			})
			.addCase(loginWithEmail.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
			})
			.addCase(loginWithGoogle.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
			})
			.addCase(loginAnonymously.fulfilled, (state, action) => {
				state.user = action.payload
				state.loading = false
			})
			.addCase(logout.fulfilled, (state) => {
				state.user = null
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
