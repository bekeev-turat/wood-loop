'use client'

import { useState } from 'react'

export const useKeyboardNavigation = (list, onSelect) => {
	const [activeIndex, setActiveIndex] = useState(-1)

	const handleKeyDown = (e) => {
		if (e.key === 'ArrowDown') {
			e.preventDefault()
			setActiveIndex((prev) => Math.min(prev + 1, list.length - 1))
		} else if (e.key === 'ArrowUp') {
			e.preventDefault()
			setActiveIndex((prev) => Math.max(prev - 1, 0))
		} else if (e.key === 'Enter') {
			e.preventDefault()
			if (activeIndex >= 0 && activeIndex < list.length) {
				onSelect(list[activeIndex])
			}
		}
	}

	const resetIndex = () => setActiveIndex(-1)

	return { activeIndex, handleKeyDown, resetIndex }
}
