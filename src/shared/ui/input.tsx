import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
	error?: string
	leftIcon?: ReactNode
	rightIcon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ className = '', label, error, leftIcon, rightIcon, ...props }, ref) => {
		return (
			<div className="w-full">
				{label && (
					<label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
						{label}
					</label>
				)}
				<div className="relative">
					{leftIcon && (
						<div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
							{leftIcon}
						</div>
					)}
					<input
						ref={ref}
						className={`
							w-full px-3 py-3 rounded-lg
							${leftIcon ? 'pl-10' : ''}
							${rightIcon ? 'pr-10' : ''}
							bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500
							focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
							${error ? 'border-red-500' : ''}
							${className}
						`}
						{...props}
					/>
					{rightIcon && (
						<div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer hover:text-gray-300">
							{rightIcon}
						</div>
					)}
				</div>
				{error && (
					<p className="mt-1 text-sm text-red-500">{error}</p>
				)}
			</div>
		)
	}
)

Input.displayName = 'Input'

