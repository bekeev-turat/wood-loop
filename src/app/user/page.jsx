'use client'

import React from 'react'
import { useAuth } from '@/hooks'
import { useRouter } from 'next/navigation'

export default function UserPage() {
	const { user, logout } = useAuth() // предполагаем, что есть функция logout
	const router = useRouter()

	if (!user) {
		return <div className='p-6 text-center'>Вы не пока авторизованы</div>
	}

	const handleLogout = async () => {
		await logout()
		router.push('/')
	}

	return (
		<div className='max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md'>
			<h1 className='text-2xl font-bold mb-4'>Профиль пользователя</h1>
			{user.photoURL && (
				<img
					src={user.photoURL}
					alt='User Avatar'
					className='w-24 h-24 rounded-full mb-4'
				/>
			)}
			<p className='mb-2'>
				<strong>Имя:</strong> {user.displayName || 'Не указано'}
			</p>
			<p className='mb-4'>
				<strong>Email:</strong> {user.email || 'Не указано'}
			</p>
			<button
				onClick={handleLogout}
				className='px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600'
			>
				Выйти
			</button>
		</div>
	)
}
