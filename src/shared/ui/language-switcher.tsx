import { useTranslation } from 'react-i18next'
import { GlobeAltIcon } from '@heroicons/react/24/outline'

export const LanguageSwitcher = () => {
	const { i18n } = useTranslation()

	const toggleLanguage = () => {
		const newLang = i18n.language === 'ru' ? 'en' : 'ru'
		i18n.changeLanguage(newLang)
	}

	return (
		<button
			onClick={toggleLanguage}
			className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-white hover:bg-gray-700/50 transition-colors"
			title="Switch language"
		>
			<GlobeAltIcon className="w-5 h-5" />
			<span className="text-sm font-medium uppercase">{i18n.language}</span>
		</button>
	)
}

