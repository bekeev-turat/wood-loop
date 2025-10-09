'use client'
import { useTheme as useNextTheme } from 'next-themes'

export function useTheme() {
	const { theme: nextTheme, setTheme: setNextTheme } = useNextTheme()

	const toggleTheme = () => {
		const newTheme = nextTheme === 'dark' ? 'light' : 'dark'
		setNextTheme(newTheme)
	}

	return {
		theme: nextTheme,
		toggleTheme,
	}
}
