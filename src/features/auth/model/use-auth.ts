import { useMemo } from 'react'
import { AUTH_STORAGE_KEY, USER_EMAIL_KEY, IS_NEW_USER_KEY } from '@entities/auth'
import type { AuthUser } from '@entities/auth'

export const useAuth = () => {
	const user = useMemo<AuthUser | null>(() => {
		const isAuthenticated = localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
		const email = localStorage.getItem(USER_EMAIL_KEY) || ''
		const isNewUser = localStorage.getItem(IS_NEW_USER_KEY) === 'true'

		if (!isAuthenticated || !email) {
			return null
		}

		return {
			email,
			isAuthenticated,
			isNewUser,
		}
	}, [])

	const isAuthenticated = user !== null

	return {
		user,
		isAuthenticated,
	}
}
