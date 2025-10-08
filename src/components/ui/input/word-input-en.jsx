'use client'

import { useEffect, useState } from 'react'
import { SearchInput } from './search'
import { useFetch } from '@/hooks'

export default function WordInputEnglish({ onChange }) {
	const { data, error, fetchData } = useFetch()
	const [en, setEn] = useState('')

	const fetchWords = async (word) => {
		if (!word) return
		await fetchData(`https://api.datamuse.com/words?sp=${word}*&max=10`)
	}

	useEffect(() => {
		if (en.length > 0) {
			const timeout = setTimeout(() => fetchWords(en), 200)
			return () => clearTimeout(timeout)
		} else {
		}
	}, [en])

	return (
		<div>
			{error ? (
				<p>Ошибка {error}</p>
			) : (
				<SearchInput
					value={en}
					onChange={(w) => setEn(w)}
					placeholder='Введите слово'
					items={data ? data.map((item) => item.word) : []}
					lengthFilters={10}
					onSelect={(val) => {
						setEn(val)
						onChange(val)
					}}
				/>
			)}
		</div>
	)
}
