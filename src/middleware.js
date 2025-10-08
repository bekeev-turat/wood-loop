import { NextResponse } from 'next/server'

export function middleware(req) {
	const session = req.cookies.get('session')?.value
	const url = req.nextUrl.clone()

	// если пользователь авторизован, редиректим с /auth/login или с /auth/register на /user
	if (url.pathname.startsWith('/auth/') && session) {
		url.pathname = '/user'
		return NextResponse.redirect(url)
	}

	// если пользователь не авторизован, редиректим с /user на /auth/login
	if (url.pathname.startsWith('/user') && !session) {
		url.pathname = '/auth/login'
		return NextResponse.redirect(url)
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/auth/login', '/user/:path*'],
}
