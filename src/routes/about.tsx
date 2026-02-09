import { createFileRoute, redirect } from '@tanstack/react-router'
import { checkAuth } from '@features/auth'

const AboutPage = () => {
	return <div className="p-2">Hello from About!</div>
}

export const Route = createFileRoute('/about')({
	beforeLoad: () => {
		if (!checkAuth()) {
			throw redirect({
				to: '/auth',
			})
		}
	},
	component: AboutPage,
})