'use client'

import GoogleIcon from '@/assets/icon/GoogleIcon'
import { Button } from '@/components/ui/button'
import { InputPassword } from '@/components/ui/input/password'
import { useAuth } from '@/hooks'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function RegisterForm() {
	const router = useRouter()

	const { registerWithEmail, loginWithGoogle } = useAuth()

	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')

	const handleEmailRegister = async (e) => {
		e.preventDefault()
		try {
			await registerWithEmail(email, password)

			router.push('/user')
		} catch (err) {
			console.error(err)
		}
	}

	const handleClickGoogleBtn = () => {
		loginWithGoogle()
		router.push('/user')
	}

	return (
		<div className='flex min-h-screen items-center justify-center'>
			<div className='w-full max-w-md rounded-2xl bg-[var(--background-2)] p-8 shadow-xl'>
				<h2 className='mb-6 text-center text-2xl font-bold'>Создать аккаунт</h2>

				<form className='space-y-4' onSubmit={handleEmailRegister}>
					<div>
						<label className='block text-sm font-medium'>Имя</label>
						<input
							type='text'
							onChange={(e) => setName(e.target.value)}
							placeholder='Your Name'
							className='mt-1 w-full rounded-xl border border-gray-300 p-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
						/>
					</div>

					<div>
						<label className='block text-sm font-medium'>
							электронная почта
						</label>
						<input
							type='email'
							onChange={(e) => setEmail(e.target.value)}
							placeholder='you@example.com'
							className='mt-1 w-full rounded-xl border border-gray-300 p-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
						/>
					</div>

					<div>
						<label className='block text-sm font-medium'>Пароль</label>

						<InputPassword
							type='password'
							onChange={(e) => setPassword(e.target.value)}
							placeholder='••••••••'
							className={'mt-1'}
						/>
					</div>

					<Button type='submit'>Зарегистрироваться</Button>
				</form>

				<div className='my-6 flex items-center'>
					<hr className='flex-1 border-gray-300' />
					<span className='mx-3 text-gray-400'>or</span>
					<hr className='flex-1 border-gray-300' />
				</div>

				<Button
					type='button'
					variant='border'
					onClick={handleClickGoogleBtn}
					className={'flex w-full items-center justify-center gap-2'}
				>
					<GoogleIcon />
					<span>Продолжить через Google</span>
				</Button>
				<p className='mt-6 text-center text-sm flex gap-1 justify-center'>
					У вас уже есть аккаунт?
					<Link href='/auth/login' className='text-indigo-600 hover:underline'>
						Войти
					</Link>
				</p>
			</div>
		</div>
	)
}
