'use client'

import { WordsTable } from '../ui/words-table'

export default function WordPreview({
	en,
	transcription,
	translated,
	audio,
	loadingTranslate,
}) {
	return (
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
	)
}
