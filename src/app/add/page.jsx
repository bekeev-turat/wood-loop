'use client'

import { useDispatch } from 'react-redux'
import WordForm from '@/components/word-form'
import { Space } from '@/components/ui/space'
import { useAuth, useUserWords } from '@/hooks'

export default function AddPage() {
	const { user } = useAuth()
	const { addWord, saveRepeatDates, incrementWordCountForDay } = useUserWords(
		user?.uid || 'mock-user',
	)

	const handleAddWord = (word) => {
		addWord(word)
		console.log(word.repeatDates)
		incrementWordCountForDay(new Date().toISOString().slice(0, 10))
		saveRepeatDates(word.repeatDates)
	}

	return (
		<main className='p-3 md:p-6 max-w-5xl w-full mx-auto'>
			<h1 className='text-2xl font-bold mb-4'>➕ Добавить слово</h1>
			<Space h={20} />
			<WordForm addWord={handleAddWord} userId={user?.uid || 'mock-user'} />
		</main>
	)
}
