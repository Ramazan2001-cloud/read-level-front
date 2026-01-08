import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	icon: ReactNode
	label: string
}

export const SocialButton = ({ icon, label, className = '', ...props }: SocialButtonProps) => {
	return (
		<button
			className={`
				flex items-center justify-center gap-2 px-4 py-3 rounded-lg
				bg-gray-800/50 border border-gray-700 text-white
				hover:bg-gray-700/50 transition-colors
				focus:outline-none focus:ring-2 focus:ring-blue-500
				${className}
			`}
			{...props}
		>
			{icon}
			<span className="font-medium">{label}</span>
		</button>
	)
}

