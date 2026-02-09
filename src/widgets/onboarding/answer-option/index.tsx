import type { QuestionType } from '@entities/onboarding'

interface AnswerOptionProps {
	text: string
	isSelected: boolean
	isDisabled: boolean
	onClick: () => void
	type: QuestionType
}

export const AnswerOption = ({ text, isSelected, isDisabled, onClick, type }: AnswerOptionProps) => {
	return (
		<button
			type="button"
			onClick={onClick}
			disabled={isDisabled}
			className={`
				w-full text-left p-4 rounded-lg border transition-all duration-200
				${isSelected
					? 'bg-blue-600/20 border-blue-500 text-white'
					: 'bg-gray-800/50 border-gray-700/50 text-gray-300 hover:border-gray-600 hover:bg-gray-800/70'
				}
				${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
			`}
		>
			<div className="flex items-center gap-3">
				<div
					className={`
						flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
						${type === 'single'
							? 'rounded-full'
							: 'rounded'
						}
						${isSelected
							? 'border-blue-500 bg-blue-500'
							: 'border-gray-600 bg-transparent'
						}
					`}
				>
					{isSelected && (
						<>
							{type === 'single' ? (
								<div className="w-2 h-2 rounded-full bg-white" />
							) : (
								<svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
									<path
										fillRule="evenodd"
										d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
										clipRule="evenodd"
									/>
								</svg>
							)}
						</>
					)}
				</div>
				<span className="flex-1 text-base">{text}</span>
			</div>
		</button>
	)
}
