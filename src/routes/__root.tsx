import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createRootRoute, Outlet, useLocation } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Navigation } from '@widgets/navigation'

const RootLayout = () => {
	const location = useLocation()
	const isAuthPage = location.pathname === '/' || location.pathname === '/auth'

	return (
		<>
			{!isAuthPage && (
				<>
					<Navigation />
					<hr />
				</>
			)}
			<Outlet />
			<TanStackRouterDevtools />
			<ReactQueryDevtools />
		</>
	)
}

export const Route = createRootRoute({ component: RootLayout })