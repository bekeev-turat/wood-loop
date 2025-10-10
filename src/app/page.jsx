'use client'

import { removeWord } from '@/store/words.slice'
import { useDispatch, useSelector } from 'react-redux'

export default function HomePage() {
	const words = useSelector((state) => state.words)
	const dispatch = useDispatch()

	return (
		<div className='container rounded-2xl mx-auto max-w-6xl p-5'>
			<h1 className='text-2xl font-bold mb-4'>📖 Мои слова</h1>

			{words.length === 0 && <p>Пока нет слов. Добавьте новые 👉 /add</p>}

			<ul className='space-y-2'>
				{words.map((word) => (
					<li key={word.id} className='flex justify-between border p-2 rounded'>
						<div>
							<strong>{word.en}</strong> [{word.transcription}] — {word.ru}
						</div>
						<button
							className='text-red-600'
							onClick={() => dispatch(removeWord(word.id))}
						>
							✖
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}
