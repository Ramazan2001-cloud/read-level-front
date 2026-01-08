import { createFileRoute } from '@tanstack/react-router'
import { AuthPage } from '@pages/auth'

export const Route = createFileRoute('/')({
	component: AuthPage,
	// Временно: главная страница - авторизация
	// Когда будет API, здесь будет проверка авторизации и редирект
})