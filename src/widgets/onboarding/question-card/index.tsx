interface QuestionCardProps {
	title: string
	step: number
	totalSteps: number
}

export const QuestionCard = ({ title, step, totalSteps }: QuestionCardProps) => {
	return (
		<div>
			<h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">{title}</h2>
			<p className="text-gray-400 text-sm">
				{step === 1 && '(1 экран, 1 выбор)'}
				{step === 2 && '(1 экран, 1 выбор)'}
				{step === 3 && '(1 экран, 1 выбор)'}
				{step === 4 && '(1 экран, до 3 выборов)'}
				{step === 5 && '(1 экран, до 2 выборов)'}
				{step === 6 && '(1 экран, 1 выбор)'}
			</p>
		</div>
	)
}
