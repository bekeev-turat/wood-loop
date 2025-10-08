'use client'

import { useEffect, useState } from 'react'
import WordInputEnglish from '../ui/input/word-input-en'
import { useFetch, useTranslate } from '@/hooks'

export default function WordInputSection({
	en,
	setEn,
	setTranscription,
	setAudio,
}) {
	const { data, loading, error, fetchData } = useFetch()
	const {
		translated,
		translateWord,
		loading: loadingTranslate,
		error: errorTranslate,
	} = useTranslate()

	const fetchSuggestions = async (word) => {
		if (!word) return
		const result = await fetchData(
			`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
		)
		if (result?.length > 0) {
			const trt =
				result?.phonetic || result?.[0]?.phonetics?.[0]?.text || '[---]'
			const audioSrc = result?.[0]?.phonetics?.[0]?.audio || ''
			setTranscription(trt)
			setAudio(audioSrc)
			translateWord({ word: result[0].word, from: 'en', to: 'ru' })
		}
	}

	useEffect(() => {
		if (en.length > 1) fetchSuggestions(en)
	}, [en])

	return (
		<div className='space-y-2'>
			<WordInputEnglish onChange={setEn} />
			{error && <p className='text-red-500'>{error}</p>}
			{errorTranslate && <p className='text-red-500'>{errorTranslate}</p>}
		</div>
	)
}
