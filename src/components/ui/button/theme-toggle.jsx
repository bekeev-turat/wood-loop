'use client'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/hooks'

export default function ThemeToggle() {
	const { theme, toggleTheme } = useTheme()

	return (
		<button
			onClick={toggleTheme}
			className='p-2 rounded-full hover:opacity-80 transition'
			suppressHydrationWarning
			aria-label='Toggle theme'
		>
			{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
		</button>
	)
}
