'use client'

import { useState } from 'react'
import { useFetch } from './useFetch'

const googleTranslateURL = ({ from, to, word }) =>
	`https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=${from}&tl=${to}&q=${encodeURIComponent(
		word,
	)}`

export function useTranslate() {
	const { loading, error, fetchData } = useFetch()
	const [translated, setTranslated] = useState('')

	const translateWord = async ({ word, from, to }) => {
		if (!word) return
		const res = await fetchData(googleTranslateURL({ word, from, to }))
		if (Array.isArray(res) && res[0] && res[0][0]) {
			setTranslated(res[0][0][0] || '')
		} else {
			setTranslated('')
		}
	}

	const reset = () => {
		console.log(55);
		
		setTranslated('')
	}

	return { translated, translateWord, loading, error, reset }
}
