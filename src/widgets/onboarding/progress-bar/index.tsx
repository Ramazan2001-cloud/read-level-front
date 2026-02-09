interface ProgressBarProps {
	progress: number
	currentStep: number
	totalSteps: number
}

export const ProgressBar = ({ progress, currentStep, totalSteps }: ProgressBarProps) => {
	return (
		<div className="w-full">
			<div className="flex justify-between items-center mb-2">
				<span className="text-sm text-gray-400">
					Вопрос {currentStep} из {totalSteps}
				</span>
				<span className="text-sm text-gray-400">{Math.round(progress)}%</span>
			</div>
			<div className="w-full bg-gray-800/50 rounded-full h-2 overflow-hidden border border-gray-700/50">
				<div
					className="h-full bg-blue-600 transition-all duration-300 ease-out rounded-full"
					style={{ width: `${progress}%` }}
				/>
			</div>
		</div>
	)
}
