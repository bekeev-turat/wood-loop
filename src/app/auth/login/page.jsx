'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import GoogleIcon from '@/assets/icon/GoogleIcon'
import { Button } from '@/components/ui/button'
import { InputPassword } from '@/components/ui/input/password'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginForm() {
	const router = useRouter()
	const { loginWithGoogle, loginWithEmail, error } = useAuth()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')

	const handleEmailLogin = async (e) => {
		e.preventDefault()
		try {
			await loginWithEmail(email, password)
			router.push('/user')
		} catch (err) {
			console.error(err)
		}
	}

	const handleClickGoogleBtn = async () => {
		await loginWithGoogle()
		router.push('/user')
	}

	return (
		<div className='flex min-h-screen items-center justify-center'>
			<div className='w-full max-w-md rounded-2xl bg-[var(--background-2)] p-8 shadow-xl'>
				<h2 className='mb-6 text-center text-2xl font-bold'>Войти</h2>
				<form onSubmit={handleEmailLogin} className='space-y-4'>
					<input
						type='email'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder='you@example.com'
						className='w-full rounded-xl border p-3'
					/>
					<InputPassword
						type='password'
						onChange={(e) => setPassword(e.target.value)}
						placeholder='••••••••'
						className='mt-1'
					/>
					<Button
						type='submit'
						className='w-full rounded-xl bg-indigo-600 p-3 text-white hover:bg-indigo-700'
					>
						Войти
					</Button>
				</form>

				<div className='my-6 flex items-center'>
					<hr className='flex-1 border-gray-300' />
					<span className='mx-3 text-gray-400'>или</span>
					<hr className='flex-1 border-gray-300' />
				</div>

				<Button
					variant='border'
					className='flex w-full items-center justify-center gap-2'
					onClick={handleClickGoogleBtn}
				>
					<GoogleIcon /> <span>Продолжить через Google</span>
				</Button>

				<p className='mt-6 text-sm flex gap-1 justify-center'>{error}</p>
				<p className='mt-6 text-sm flex gap-1 justify-center'>
					У вас нет аккаунта?
					<Link
						href='/auth/register'
						className='text-indigo-600 hover:underline'
					>
						Создать аккаунт
					</Link>
				</p>
			</div>
		</div>
	)
}
