export interface OnboardingAnswers {
	purpose: string
	readingFrequency: string
	level: string
	interests: string[]
	obstacles: string[]
	timeAvailable: string
}

export type QuestionType = 'single' | 'multiple'

export interface Question {
	id: keyof OnboardingAnswers
	title: string
	type: QuestionType
	maxSelections?: number
	options: string[]
}
