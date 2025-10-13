export function saveUserToStorage(user) {
	if (!user) return

	try {
		const serialized = JSON.stringify(user)
		localStorage.setItem('user', serialized)

		document.cookie = `user=${encodeURIComponent(
			serialized,
		)}; path=/; max-age=${60 * 60 * 24 * 7}`
	} catch (err) {
		console.error('Failed to save user to storage:', err)
	}
}

export function getUserFromStorage() {
	try {
		const local = localStorage.getItem('user')
		if (local) return JSON.parse(local)

		const cookieMatch = document.cookie.match(/user=([^;]+)/)
		if (cookieMatch) return JSON.parse(decodeURIComponent(cookieMatch[1]))

		return null
	} catch {
		return null
	}
}

export function clearUserFromStorage() {
	try {
		localStorage.removeItem('user')
	} catch (err) {
		console.error('Failed to clear user from storage:', err)
	}
}
