'use client'
import { appRouts } from '@/const/routs'
import Link from 'next/link'
import { Button } from './ui/button'
import { useAuth } from '@/hooks'

export function Header() {
	const { user, loading } = useAuth()

	return (
		<header className='bg-[var(--background-2)] relative py-2'>
			<div className='flex justify-between items-center px-2.5 py-1  max-w-7xl w-full mx-auto'>
				<Link
					className='hover:bg-[var(--hover-1)] transition rounded-xl'
					href={appRouts.home}
				>
					<div className='rounded-full bg-amber-50 w-9 h-9'></div>
				</Link>

				<div className='flex gap-2'>
					<Link
						className='hover:bg-[var(--hover-1)] flex items-center p-2 transition rounded-xl text-nowrap'
						href={appRouts.words}
					>
						Слова на сегодня
					</Link>
					<Link
						className='hover:bg-[var(--hover-1)] flex items-center p-2 transition rounded-xl text-nowrap'
						href={appRouts.addWord}
					>
						Добавить слово
					</Link>

					{loading ? (
						<Button>... Загрузка</Button>
					) : (
						<Button link={user?.email ? '/user' : '/auth/login'}>
							{user?.email ? 'Профиль' : 'Вход'}
						</Button>
					)}
				</div>
			</div>
		</header>
	)
}
