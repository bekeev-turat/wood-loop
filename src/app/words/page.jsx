'use client'

import { WordsTable } from '@/components/ui/words-table'
import { useAuth, useUserWords } from '@/hooks'
import { useEffect, useState } from 'react'

export default function RepeatPage() {
	const { user, loading: userLoading } = useAuth()
	const { getUserWords } = useUserWords(user?.uid || 'mock-user')
	const [words, setWords] = useState([])
	const [loading, setLoading] = useState(true)

	// определяем сегодняшнюю дату
	const today = new Date().toISOString().slice(0, 10) // '2025-10-08'

	useEffect(() => {
		if (userLoading || !user?.uid) return
		const fetchData = async () => {
			setLoading(true)
			const data = await getUserWords(today)
			setWords(data)
			setLoading(false)
		}
		fetchData()
	}, [today, userLoading])

	if (loading || userLoading)
		return <div className='p-6 text-center'>Загрузка...</div>

	return (
		<div className='p-3 md:p-6 max-w-5xl w-full mx-auto'>
			<h1 className='text-2xl font-bold mb-4'>Слова на сегодня ({today})</h1>

			{words.length === 0 ? (
				<p>На сегодня нет слов для повторения 😌</p>
			) : (
				<WordsTable words={words} />
				// <table className='w-full border-collapse'>
				// 	<thead>
				// 		<tr className='bg-gray-100 border-b'>
				// 			<th className='p-2 text-left'>#</th>
				// 			<th className='p-2 text-left'>Английское слово</th>
				// 			<th className='p-2 text-left'>Перевод</th>
				// 			<th className='p-2 text-left'>Транскрипция</th>
				// 			<th className='p-2 text-left'>Вес</th>
				// 		</tr>
				// 	</thead>
				// 	<tbody>
				// 		{words.map((w, i) => (
				// 			<tr key={w.id} className='border-b hover:bg-gray-50'>
				// 				<td className='p-2'>{i + 1}</td>
				// 				<td className='p-2 font-medium'>{w.en}</td>
				// 				<td className='p-2'>{w.ru}</td>
				// 				<td className='p-2'>{w.transcription}</td>
				// 				<td className='p-2'>{w.weight}</td>
				// 			</tr>
				// 		))}
				// 	</tbody>
				// </table>
			)}
		</div>
	)
}
