import { createSlice, PayloadAction } from '@reduxjs/toolkit'

/**
 * ✅ Тип слова
 *  id: string
 * userId: string
 * en: string
 * ru: string
 * transcription?: string
 * nextReview: Date
 * history: Date[]
 * createdAt: Date
 */

// ✅ Начальное состояние
const initialState = []

const wordsSlice = createSlice({
	name: 'words',
	initialState,
	reducers: {
		addWord: (state, action) => {
			// при добавлении всегда нормализуем даты (иначе Date может стать строкой после сохранения)
			state.push({
				...action.payload,
				nextReview: new Date(action.payload.nextReview),
				createdAt: new Date(action.payload.createdAt),
				history: action.payload.history.map((d) => new Date(d)),
			})
		},
		removeWord: (state, action) => {
			return state.filter((word) => word.id !== action.payload)
		},
		updateWord: (state, action) => {
			const index = state.findIndex((w) => w.id === action.payload.id)
			if (index !== -1) {
				state[index] = {
					...action.payload,
					nextReview: new Date(action.payload.nextReview),
					createdAt: new Date(action.payload.createdAt),
					history: action.payload.history.map((d) => new Date(d)),
				}
			}
		},
		markReviewed: (state, action) => {
			const word = state.find((w) => w.id === action.payload.id)
			if (word) {
				word.history.push(new Date()) // ✅ записываем сегодняшнюю дату в историю
				word.nextReview = action.payload.nextDate // ✅ переносим на новую дату
			}
		},
	},
})

export const { addWord, removeWord, updateWord, markReviewed } =
	wordsSlice.actions
export default wordsSlice.reducer
