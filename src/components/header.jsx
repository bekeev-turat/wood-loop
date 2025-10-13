'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { appRouts } from '@/const/routs'
import { Space } from './ui/space'
import { Button } from './ui/button'
import { useAuth } from '@/hooks'
import clsx from 'clsx'
import ThemeToggle from './ui/button/theme-toggle'

export function Header() {
	const [isOpen, setIsOpen] = useState(false)
	const [show, setShow] = useState(false)

	const handleClickOutside = (e) => {
		if (e.target.classList.contains('backdrop')) {
			setShow(false)
			setTimeout(() => setIsOpen(false), 200)
		}
	}

	return (
		<>
			{isOpen && (
				<div
					className={`backdrop fixed inset-0 bg-black/50 z-10 transition-opacity duration-300 ${
						isOpen
							? 'opacity-100 pointer-events-auto'
							: 'opacity-0 pointer-events-none'
					}`}
					onClick={handleClickOutside}
				></div>
			)}

			<header className='bg-[var(--color-bg-secondary)] shadow-sm fixed w-full top-0 left-0 z-50'>
				<div className='max-w-6xl mx-auto flex justify-between items-center px-4 py-1'>
					<h1 className='text-xl font-bold'>Worly</h1>
					<div className='flex gap-6'>
						<ThemeToggle />

						<button
							onClick={() => setIsOpen(!isOpen)}
							className='p-2 rounded-md hover:bg-[var(--color-hover)] transition md:hidden'
							aria-label='Toggle menu'
						>
							{isOpen ? <X size={24} /> : <Menu size={24} />}
						</button>

						{/* Навигация для десктопа */}
						<HeaderNav className='hidden md:flex gap-6' />
					</div>
				</div>

				{/* Мобильное меню */}
				<HeaderNav
					isMobile={true}
					className={clsx(
						'md:hidden flex flex-col items-center gap-2 bg-white text-black transition-all duration-300 overflow-hidden',
						isOpen ? 'max-h-60 opacity-100 py-4' : 'max-h-0 opacity-0 py-0',
					)}
					onClick={() => isOpen(false)}
				/>
			</header>
			<Space h={80} />
		</>
	)
}

export function HeaderNav({ className, isMobile, onClick }) {
	const { user } = useAuth()

	return (
		<nav className={className}>
			<Link
				className='hover:bg-[var(--hover-1)] flex items-center p-2 transition text-nowrap'
				href={appRouts.home}
				onClick={onClick}
			>
				Главная
			</Link>
			<Link
				className='hover:bg-[var(--hover-1)] flex items-center p-2 transition text-nowrap'
				href={appRouts.words}
				onClick={onClick}
			>
				Слова на сегодня
			</Link>
			<Link
				className='hover:bg-[var(--hover-1)] flex items-center p-2 transition text-nowrap'
				href={appRouts.addWord}
				onClick={onClick}
			>
				Добавить слово
			</Link>
			{isMobile ? (
				<Link
					className='hover:bg-[var(--hover-1)] flex items-center p-2 transition'
					href={user?.email ? '/user' : '/auth/login'}
					onClick={onClick}
				>
					{user?.email ? 'Профиль' : 'Вход'}
				</Link>
			) : (
				<Button link={user?.email ? '/user' : '/auth/login'}>
					{user?.email ? 'Профиль' : 'Вход'}
				</Button>
			)}
		</nav>
	)
}
