import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	width: 0,
	isMobile: false,
}

const screenSlice = createSlice({
	name: 'screen',
	initialState,
	reducers: {
		setWidth: (state, action) => {
			state.width = action.payload
			state.isMobile = action.payload <= 768
		},
		setInitialDeviceType: (state, action) => {
			state.isMobile = action.payload
		},
	},
})

export const { setWidth, setInitialDeviceType } = screenSlice.actions
export default screenSlice.reducer
