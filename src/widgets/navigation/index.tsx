import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export const Navigation = () => {
	const { t } = useTranslation()
	
	return (
		<div className="p-2 flex gap-2">
			<Link to="/home" className="[&.active]:font-bold">
				{t('common.home')}
			</Link>
			<Link to="/about" className="[&.active]:font-bold">
				{t('common.about')}
			</Link>
		</div>
	)
}