'use client'


import {
	loginAnonymously,
	loginWithEmail,
	loginWithGoogle,
	logout,
	registerWithEmail,
} from '@/store/auth'
import { useDispatch, useSelector } from 'react-redux'

export const useAuth = () => {
	const dispatch = useDispatch()
	const { user, loading, error } = useSelector((state) => state.auth)

	const wrapThunk =
		(thunk) =>
		async (...args) => {
			try {
				const result = await dispatch(thunk(...args)).unwrap()
				return result
			} catch (err) {
				throw err
			}
		}

	return {
		user,
		loading,
		error,
		registerWithEmail: wrapThunk(registerWithEmail),
		loginWithEmail: wrapThunk(loginWithEmail),
		loginWithGoogle: wrapThunk(loginWithGoogle),
		loginAnonymously: wrapThunk(loginAnonymously),
		logout: wrapThunk(logout),
	}
}
