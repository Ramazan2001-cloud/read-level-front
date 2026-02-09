import { createFileRoute, redirect } from '@tanstack/react-router'
import { checkAuth } from '@features/auth'

const HomePage = () => {
	return (
		<div className="p-2">
			<h3>Welcome Home!</h3>
		</div>
	)
}

export const Route = createFileRoute('/home')({
	beforeLoad: () => {
		if (!checkAuth()) {
			throw redirect({
				to: '/auth',
			})
		}
	},
	component: HomePage,
})
