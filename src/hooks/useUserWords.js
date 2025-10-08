'use client'

import { useCallback } from 'react'
import { db } from '@/lib/firebase'
import {
	collection,
	doc,
	addDoc,
	getDoc,
	getDocs,
	query,
	where,
	orderBy,
	setDoc,
	updateDoc,
	increment,
	serverTimestamp,
} from 'firebase/firestore'

/**
 * Хук для работы со словами пользователя и статистикой изучения
 */
export function useUserWords(userId) {
	if (!userId) throw new Error('User not authenticated')

	/**
	 * Добавляет слово и сохраняет даты повторений
	 */
	const addWord = useCallback(
		async (word) => {
			if (!word || !word.en || !word.ru) {
				throw new Error('Invalid word data')
			}

			const repeatDates = Array.isArray(word.repeatDates)
				? word.repeatDates
				: []

			const userWordsRef = collection(db, 'users', userId, 'words')

			await addDoc(userWordsRef, {
				en: word.en.trim(),
				ru: word.ru.trim(),
				audio: word.audio || null,
				transcription: word.transcription || '[—]',
				addedAt: serverTimestamp(),
				repeatAt: repeatDates,
			})
		},
		[userId],
	)

	/**
	 * Получает все слова пользователя
	 * или фильтрует по конкретной дате повторения (YYYY-MM-DD)
	 */
	const getUserWords = useCallback(
		async (dateFilter) => {
			const userWordsRef = collection(db, 'users', userId, 'words')
			let q

			if (dateFilter) {
				q = query(userWordsRef, where('repeatAt', 'array-contains', dateFilter))
			} else {
				q = query(userWordsRef, orderBy('addedAt', 'desc'))
			}

			const snapshot = await getDocs(q)
			return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
		},
		[userId],
	)

	/**
	 * Увеличивает количество реально выученных слов за сегодня
	 */
	const incrementWordCountForDay = useCallback(
		async (dateStr) => {
			if (!dateStr) return

			const docRef = doc(db, 'users', userId, 'wordStats', dateStr)
			const docSnap = await getDoc(docRef)

			if (docSnap.exists()) {
				await updateDoc(docRef, { saved: increment(1) })
			} else {
				await setDoc(docRef, { count: 0, saved: 1 })
			}
		},
		[userId],
	)

	/**
	 * Сохраняет даты повторений в коллекции repeatDates
	 */
	const saveRepeatDates = useCallback(
		async (repeatDates) => {
			if (!Array.isArray(repeatDates) || repeatDates.length === 0) return

			for (const date of repeatDates) {
				if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
					console.warn(`Invalid repeat date format: ${date}`)
					continue
				}

				const dateRef = doc(db, 'users', userId, 'wordStats', date)
				const snap = await getDoc(dateRef)

				if (snap.exists()) {
					await updateDoc(dateRef, { count: increment(1) })
				} else {
					await setDoc(dateRef, { count: 1, saved: 0 })
				}
			}
		},
		[userId],
	)

	/**
	 * Получает статистику выученных слов за диапазон дат
	 */
	const getWordStats = useCallback(
		async (startDate, endDate) => {
			const start =
				typeof startDate === 'string' ? new Date(startDate) : startDate
			const end = typeof endDate === 'string' ? new Date(endDate) : endDate

			if (!(start instanceof Date) || isNaN(start.getTime())) {
				throw new Error('Invalid startDate')
			}
			if (!(end instanceof Date) || isNaN(end.getTime())) {
				throw new Error('Invalid endDate')
			}

			// Преобразуем в строки YYYY-MM-DD
			const startStr = start.toISOString().slice(0, 10)
			const endStr = end.toISOString().slice(0, 10)

			// Запрос по диапазону
			const q = query(
				collection(db, 'users', userId, 'wordStats'),
				orderBy('__name__', 'asc'),
				where('__name__', '>=', startStr),
				where('__name__', '<=', endStr),
			)

			const snapshot = await getDocs(q)
			const stats = {}

			snapshot.forEach((doc) => {
				stats[doc.id] = doc.data()
			})

			return stats
		},
		[userId],
	)

	return {
		addWord,
		getUserWords,
		incrementWordCountForDay,
		saveRepeatDates,
		getWordStats,
	}
}
