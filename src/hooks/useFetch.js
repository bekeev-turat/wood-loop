'use client'

import { useState, useCallback } from 'react'

export function useFetch() {
	const [data, setData] = useState(null)
	const [error, setError] = useState(null)
	const [loading, setLoading] = useState(false)

	const fetchData = useCallback(async (url, options) => {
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

	return { data, error, loading, fetchData }
}
