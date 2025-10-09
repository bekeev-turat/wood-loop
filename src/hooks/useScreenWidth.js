'use client'

import { useEffect } from 'react'
import { setWidth } from '@/store/screen.slice'
import { useDispatch, useSelector } from 'react-redux'

export const useScreenWidth = () => {
	const dispatch = useDispatch()
	const width = useSelector((state) => state.screen.width)

	useEffect(() => {
		if (typeof window === 'undefined') return

		const handleResize = () => {
			dispatch(setWidth(window.innerWidth))
		}

		window.addEventListener('resize', handleResize)
		handleResize() // установить начальное значение

		return () => {
			window.removeEventListener('resize', handleResize)
		}
	}, [dispatch])

	return {
		width,
		loading: width === 0,
		isMobile: width <= 768,
	}
}
