import { db } from '@/lib/firebase'
import {
	collection,
	doc,
	getDoc,
	getDocs,
	query,
	where,
	orderBy,
	setDoc,
	updateDoc,
	increment,
} from 'firebase/firestore'

/**
 * Увеличивает счетчик слов для конкретного пользователя на конкретный день
 * @param {string} userId - ID пользователя
 * @param {string[]} repeatDates - массив дат в формате 'YYYY-MM-DD'
 */

export async function incrementWordCountForDay(userId, dateStr) {
	if (!userId) throw new Error('userId обязателен')

	const docRef = doc(db, 'users', userId, 'wordStats', dateStr)
	const docSnap = await getDoc(docRef)

	if (docSnap.exists()) {
		await updateDoc(docRef, {
			count: increment(1),
			saved: increment(1),
		})
	} else {
		await setDoc(docRef, { count: 1, saved: 1 })
	}
}

import { db } from '@/lib/firebase'
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore'

/**
 * Сохраняет выбранные даты повторений для пользователя в Firestore
 * @param {string} userId - ID пользователя
 * @param {string[]} repeatDates - массив дат в формате 'YYYY-MM-DD'
 */
export async function saveRepeatDates(userId, repeatDates) {
	if (!userId) throw new Error('User not authenticated')
	if (!repeatDates || repeatDates.length === 0) return

	for (const date of repeatDates) {
		const dateRef = doc(db, 'users', userId, 'repeatDates', date)
		const snap = await getDoc(dateRef)
		if (snap.exists()) {
			await updateDoc(dateRef, { count: increment(1) })
		} else {
			await setDoc(dateRef, { count: 1 })
		}
	}
}

/**
 */
/**
 * 
 * Увеличивает счетчик слов для конкретного пользователя на конкретный день
 * @param {string} userId - ID пользователя
 * @param {string[]} repeatDates - массив дат в формате 'YYYY-MM-DD'
 */

export async function getWordStats(userId, startDate, endDate) {
	if (!userId) throw new Error('userId обязателен')

	const start = typeof startDate === 'string' ? new Date(startDate) : startDate
	const end = typeof endDate === 'string' ? new Date(endDate) : endDate

	const startStr = start.toISOString().slice(0, 10)
	const endStr = end.toISOString().slice(0, 10)

	const q = query(
		collection(db, 'users', userId, 'wordStats'),
		where('__name__', '>=', startStr),
		where('__name__', '<=', endStr),
		orderBy('__name__', 'asc'),
	)

	const querySnapshot = await getDocs(q)
	const stats = {}
	querySnapshot.forEach((doc) => {
		stats[doc.id] = doc.data()
	})
	return stats
}
