import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { AppProviders } from './app/providers'
import '@shared/lib/i18n'
import './index.css'

// Render the app
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
	const root = ReactDOM.createRoot(rootElement)
	root.render(
		<StrictMode>
			<AppProviders />
		</StrictMode>,
	)
}