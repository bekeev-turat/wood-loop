'use client'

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
		<div >
			<h1 className='max-w-5xl mx-auto text-2xl font-bold'>
				➕ Добави слово
			</h1>
			<Space h={20} />
			<WordForm addWord={handleAddWord} userId={user?.uid || 'mock-user'} />
		</div>
	)
}
