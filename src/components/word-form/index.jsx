'use client'

import { useEffect, useState } from 'react'
import WordInputEnglish from '../ui/input/word-input-en'
import { useFetch, useTranslate } from '@/hooks'
import { WordsTable } from '../ui/words-table'
import { Space } from '../ui/space'
import WordCalendar from './word-calendar'
import { Button } from '../ui/button'
import { BgWrapper } from '../ui/bg-wrapper'

export default function WordForm({ addWord, userId }) {
	const [selectedDays, setSelectedDays] = useState([])
	const { loading, error, fetchData } = useFetch()
	const [transcription, setTranscription] = useState('[---]')
	const [audio, setAudio] = useState('')
	const {
		translated,
		translateWord,
		loading: loadingTranslate,
		error: errorTranslate,
		reset,
	} = useTranslate()
	const [en, setEn] = useState('')

	const fetchSuggestions = async (word) => {
		if (!word) return
		const result = await fetchData(
			`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
		)
		if (result?.length > 0) {
			const trt =
				result?.phonetic ||
				result?.[0]?.phonetics?.[0]?.text ||
				result?.[0]?.phonetics?.[1]?.text ||
				result?.[0]?.phonetics?.[2]?.text ||
				'[---]'
			const audioSrc =
				result?.[0]?.phonetics?.[0]?.audio ||
				result?.[0]?.phonetics?.[1]?.audio ||
				result?.[0]?.phonetics?.[2]?.audio ||
				''
			setTranscription(trt)
			setAudio(audioSrc)

			translateWord({ word: result[0].word, from: 'en', to: 'ru' })
		}
	}

	useEffect(() => {
		if (en.length > 1) fetchSuggestions(en)
	}, [en])

	const handleSubmit = async (e) => {
		e.preventDefault()
		if (!en || !translated) return

		const wordObj = {
			en,
			ru: translated,
			transcription,
			audio,
			repeatDates: selectedDays,
		}

		await addWord(wordObj)

		reset()
		setEn('')
		setTranscription('[---]')
		setAudio('')
		setSelectedDays([])
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-3'>
			<BgWrapper bgColor='primary'>
				<WordInputEnglish onChange={setEn} />
				{error && <p className='text-red-500'>{error}</p>}
				{errorTranslate && <p className='text-red-500'>{errorTranslate}</p>}

				<Space h={40} />
				<WordsTable
					words={[
						{
							id: 'preview',
							en: loadingTranslate ? 'Загрузка...' : en || '___',
							transcription: loadingTranslate ? '[...]' : transcription,
							ru: loadingTranslate ? '... переводим' : translated || '___',
							audio,
						},
					]}
				/>
			</BgWrapper>

			<Space h={40} />
			<BgWrapper>
				<WordCalendar
					userId={userId}
					selectedDays={selectedDays}
					setSelectedDays={setSelectedDays}
				/>

				<Space h={40} />
				<Button
					className='max-w-80'
					type='submit'
					disabled={loading || loadingTranslate}
				>
					{loading || loadingTranslate ? 'Загрузка...' : 'Добавить'}
				</Button>
			</BgWrapper>
		</form>
	)
}
