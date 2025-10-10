export const translateWord = async (word) => {
	const res = await fetch('https://libretranslate.com/translate', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ q: word, source: 'en', target: 'ru' }),
	})
	const data = await res.json()
	return data.translatedText
}
