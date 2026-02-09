import { createFileRoute, redirect } from '@tanstack/react-router'
import { Button } from '@shared/ui'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useOnboarding } from '@features/onboarding'
import { QUESTIONS } from '@entities/onboarding'
import { ProgressBar, QuestionCard, AnswerOption } from '@widgets/onboarding'
import { checkAuth } from '@features/auth'

const OnboardingPage = () => {
	const {
		currentStep,
		currentQuestion,
		progress,
		handleAnswerSelect,
		handleNext,
		handleBack,
		getCurrentAnswer,
		canProceed,
	} = useOnboarding()

	return (
		<div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
			<div className="w-full max-w-2xl">
				{/* Прогресс-бар */}
				<ProgressBar progress={progress} currentStep={currentStep + 1} totalSteps={QUESTIONS.length} />

				{/* Карточка вопроса */}
				<div className="mt-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
					<QuestionCard
						title={currentQuestion.title}
						step={currentStep + 1}
						totalSteps={QUESTIONS.length}
					/>

					<div className="mt-8 space-y-3">
						{currentQuestion.options.map((option) => {
							const isSelected =
								currentQuestion.type === 'single'
									? getCurrentAnswer() === option
									: (getCurrentAnswer() as string[]).includes(option)
							const isDisabled =
								currentQuestion.type === 'multiple' &&
								!isSelected &&
								(getCurrentAnswer() as string[]).length >= (currentQuestion.maxSelections || Infinity)

							return (
								<AnswerOption
									key={option}
									text={option}
									isSelected={isSelected}
									isDisabled={isDisabled}
									onClick={() => handleAnswerSelect(option)}
									type={currentQuestion.type}
								/>
							)
						})}
					</div>

					{/* Кнопки навигации */}
					<div className="mt-8 flex justify-between gap-4">
						<Button
							variant="secondary"
							onClick={handleBack}
							disabled={currentStep === 0}
							className="flex items-center gap-2 px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
						>
							<ArrowLeftIcon className="w-5 h-5" />
							Назад
						</Button>

						<Button
							variant="primary"
							onClick={handleNext}
							disabled={!canProceed()}
							className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{currentStep === QUESTIONS.length - 1 ? 'Завершить' : 'Далее'}
							{currentStep < QUESTIONS.length - 1 && <ArrowRightIcon className="w-5 h-5" />}
						</Button>
					</div>
				</div>
			</div>
		</div>
	)
}

export const Route = createFileRoute('/onboarding/')({
	beforeLoad: () => {
		if (!checkAuth()) {
			throw redirect({
				to: '/auth',
			})
		}
	},
	component: OnboardingPage,
})
