import { NextResponse } from 'next/server'
import { auth } from '@/lib/firebase-admin'

export async function POST(request) {
	const { token } = await request.json()
	if (!token)
		return NextResponse.json({ error: 'No token provided' }, { status: 400 })

	try {
		const expiresIn = 60 * 60 * 24 * 7 * 1000 // 7 дней
		const sessionCookie = await auth.createSessionCookie(token, { expiresIn })

		const response = NextResponse.json({ success: true })
		response.cookies.set({
			name: 'session',
			value: sessionCookie,
			httpOnly: true,
			secure: true,
			path: '/',
			sameSite: 'strict',
			maxAge: expiresIn / 1000,
		})
		return response
	} catch (err) {
		console.error('Login failed:', err)
		return NextResponse.json({ error: 'Login failed' }, { status: 401 })
	}
}
