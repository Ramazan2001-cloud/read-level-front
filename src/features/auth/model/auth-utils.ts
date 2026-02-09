import { AUTH_STORAGE_KEY } from '@entities/auth'

export const checkAuth = (): boolean => {
	return localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
}
