import { onAuthStateChanged } from 'firebase/auth'
import { setUser } from './auth.slice'
import { authClient } from '@/lib/firebase'

export const initAuthListener = () => (dispatch) => {
	onAuthStateChanged(authClient, (user) => {
		if (user) {
			dispatch(
				setUser({
					uid: user.uid,
					email: user.email,
					displayName: user.displayName,
					createdAt: user.createdAt,
					photoURL: user.photoURL,
					isAnonymous: user.isAnonymous,
				}),
			)
		} else {
			dispatch(setUser(null))
		}
	})
}
