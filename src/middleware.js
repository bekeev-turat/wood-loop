import { NextResponse } from 'next/server'

export function middleware(req) {
	const session = req.cookies.get('session')?.value
	const url = req.nextUrl.clone()

	if (url.pathname.startsWith('/auth/') && session) {
		url.pathname = '/user'
		return NextResponse.redirect(url)
	}

	if (url.pathname.startsWith('/user') && !session) {
		url.pathname = '/auth/login'
		return NextResponse.redirect(url)
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/auth/login', '/user/:path*'],
}
