import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	width: 0, // по умолчанию (SSR ещё не знает ширину)
}

const screenSlice = createSlice({
	name: 'screen',
	initialState,
	reducers: {
		setWidth: (state, action) => {
			state.width = action.payload
		},
	},
})

export const { setWidth } = screenSlice.actions
export default screenSlice.reducer
