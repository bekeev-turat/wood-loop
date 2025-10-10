// // Хелперы для сохранения и загрузки повторений в localStorage

// const STORAGE_KEY = 'userRepeatDays'

// export const loadRepeatDays = (startDate) => {
// 	try {
// 		const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
// 		return data[startDate] || null
// 	} catch {
// 		return null
// 	}
// }

// export const saveRepeatDays = (startDate, days) => {
// 	try {
// 		const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
// 		data[startDate] = days
// 		localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
// 	} catch (e) {
// 		console.error('Ошибка при сохранении повторений:', e)
// 	}
// }
