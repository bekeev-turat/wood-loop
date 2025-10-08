'use client'

import { Provider, useDispatch, useSelector } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import wordsReducer from '@/store/words.slice'
import screenReducer from '@/store/screen.slice'
import authReducer from '@/store/auth/auth.slice'
import { loginAnonymously, initAuthListener } from '@/store/auth'
import { useEffect } from 'react'

export const store = configureStore({
	reducer: {
		words: wordsReducer,
		screen: screenReducer,
		auth: authReducer,
	},
})

function AuthInitializer({ children }) {
	const dispatch = useDispatch()
	const { user, loading } = useSelector((state) => state.auth)

	useEffect(() => {
		dispatch(initAuthListener())
	}, [dispatch])

	useEffect(() => {
		if (!loading && !user) {
			dispatch(loginAnonymously())
			console.log('Анонимный вход выполнен')
		}
	}, [loading, user, dispatch])

	return children
}

export function ReduxProvider({ children }) {
	return (
		<Provider store={store}>
			<AuthInitializer>{children}</AuthInitializer>
		</Provider>
	)
}
