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
					name: user.displayName,
					isAnonymous: user.isAnonymous,
				}),
			)
		} else {
			dispatch(setUser(null))
		}
	})
}
