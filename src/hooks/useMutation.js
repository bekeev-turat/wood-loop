'use client'

import { useState, useCallback } from 'react'

export function useMutation() {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)
	const [data, setData] = useState(null)
	/**
	 * Выполняет мутацию (POST, PUT, DELETE)
	 * @param {string} url - адрес запроса
	 * @param {object} options - fetch options: method, headers, body
	 */
	const mutate = useCallback(async (url, options = {}) => {
		setLoading(true)
		setError(null)
		try {
			const res = await fetch(url, options)
			if (!res.ok) throw new Error(`Ошибка: ${res.status}`)
			const json = await res.json()
			setData(json)
			return json
		} catch (err) {
			setError(err.message || 'Неизвестная ошибка')
			return null
		} finally {
			setLoading(false)
		}
	}, [])

	return { data, loading, error, mutate }
}
