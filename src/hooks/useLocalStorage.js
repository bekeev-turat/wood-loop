'use client'
import { useState } from 'react'

export function useLocalStorage(key, initialValue) {
	// читаем сразу из localStorage
	const getInitialValue = () => {
		if (typeof window === 'undefined') return initialValue
		const item = localStorage.getItem(key)
		return item !== null ? item : initialValue
	}

	const [storedValue, setStoredValue] = useState(getInitialValue)

	const setValue = (value) => {
		try {
			const valueToStore =
				value instanceof Function ? value(storedValue) : value
			setStoredValue(valueToStore)
			localStorage.setItem(key, valueToStore)
		} catch (error) {
			console.error(`Ошибка записи localStorage ключа "${key}":`, error)
		}
	}

	return [storedValue, setValue]
}
