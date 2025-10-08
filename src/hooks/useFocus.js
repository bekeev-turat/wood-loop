'use client'

import { useState } from 'react'

export const useFocus = () => {
	const [isFocused, setIsFocused] = useState(false)

	const handleFocus = () => setIsFocused(true)

	const handleBlur = () => {
		setTimeout(() => setIsFocused(false), 150)
	}

	return { isFocused, handleFocus, handleBlur }
}
