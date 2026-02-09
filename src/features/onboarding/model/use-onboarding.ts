import { useState, useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import type { OnboardingAnswers } from '@entities/onboarding'
import { QUESTIONS, STORAGE_KEY } from '@entities/onboarding'

const initialAnswers: OnboardingAnswers = {
	purpose: '',
	readingFrequency: '',
	level: '',
	interests: [],
	obstacles: [],
	timeAvailable: '',
}

export const useOnboarding = () => {
	const navigate = useNavigate()
	const [currentStep, setCurrentStep] = useState(0)
	const [answers, setAnswers] = useState<OnboardingAnswers>(initialAnswers)

	// Загружаем сохраненные ответы при монтировании
	useEffect(() => {
		const saved = localStorage.getItem(STORAGE_KEY)
		if (saved) {
			try {
				setAnswers(JSON.parse(saved))
			} catch (e) {
				console.error('Failed to load onboarding answers:', e)
			}
		}
	}, [])

	// Сохраняем ответы в localStorage при изменении
	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
	}, [answers])

	const currentQuestion = QUESTIONS[currentStep]
	const progress = ((currentStep + 1) / QUESTIONS.length) * 100

	const handleAnswerSelect = (option: string) => {
		if (currentQuestion.type === 'single') {
			setAnswers((prev) => ({
				...prev,
				[currentQuestion.id]: option,
			}))
		} else {
			setAnswers((prev) => {
				const currentAnswers = (prev[currentQuestion.id as keyof OnboardingAnswers] as string[]) || []
				const maxSelections = currentQuestion.maxSelections || Infinity
				
				if (currentAnswers.includes(option)) {
					// Убираем выбор
					return {
						...prev,
						[currentQuestion.id]: currentAnswers.filter((a) => a !== option),
					}
				} else {
					// Добавляем выбор, если не превышен лимит
					if (currentAnswers.length < maxSelections) {
						return {
							...prev,
							[currentQuestion.id]: [...currentAnswers, option],
						}
					}
					return prev
				}
			})
		}
	}

	const handleNext = () => {
		if (currentStep < QUESTIONS.length - 1) {
			setCurrentStep((prev) => prev + 1)
		} else {
			handleComplete()
		}
	}

	const handleBack = () => {
		if (currentStep > 0) {
			setCurrentStep((prev) => prev - 1)
		}
	}

	const handleComplete = () => {
		// Сохраняем финальные ответы
		localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
		// TODO: Здесь будет отправка на бэкенд
		console.log('Onboarding completed:', answers)
		// Перенаправляем на главную страницу
		navigate({ to: '/home' })
	}

	const getCurrentAnswer = () => {
		const answer = answers[currentQuestion.id as keyof OnboardingAnswers]
		if (currentQuestion.type === 'single') {
			return answer as string
		}
		return (answer as string[]) || []
	}

	const canProceed = () => {
		const answer = getCurrentAnswer()
		if (currentQuestion.type === 'single') {
			return !!answer
		}
		return Array.isArray(answer) && answer.length > 0
	}

	return {
		currentStep,
		currentQuestion,
		progress,
		answers,
		handleAnswerSelect,
		handleNext,
		handleBack,
		getCurrentAnswer,
		canProceed,
	}
}
