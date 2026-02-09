import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import {
	EnvelopeIcon,
	LockClosedIcon,
	EyeIcon,
	EyeSlashIcon,
	ArrowRightIcon,
} from '@heroicons/react/24/outline'
import { Button, Input, SocialButton, LanguageSwitcher } from '@shared/ui'
import { AUTH_STORAGE_KEY, USER_EMAIL_KEY, IS_NEW_USER_KEY } from '@entities/auth'

const AuthPage = () => {
	const { t } = useTranslation();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setError('');

		if (!email || !password) {
			setError(t('auth.fillAllFields'));
			return;
		}

		// Временная имитация авторизации
		// TODO: Здесь будет реальная логика авторизации через API
		console.log('Авторизация:', { email, password });

		// Сохраняем в localStorage для имитации авторизованного пользователя
		localStorage.setItem(AUTH_STORAGE_KEY, 'true');
		localStorage.setItem(USER_EMAIL_KEY, email);
		localStorage.removeItem(IS_NEW_USER_KEY); // Убираем флаг нового пользователя при авторизации

		// Перенаправляем на главную страницу приложения
		navigate({ to: '/home' });
	}

	const handleRegister = () => {
		setError('');

		if (!email || !password) {
			setError(t('auth.fillAllFields'));
			return;
		}

		// Временная имитация регистрации
		// TODO: Здесь будет реальная логика регистрации через API
		console.log('Регистрация:', { email, password });

		// Сохраняем в localStorage для имитации зарегистрированного пользователя
		localStorage.setItem(AUTH_STORAGE_KEY, 'true');
		localStorage.setItem(USER_EMAIL_KEY, email);
		localStorage.setItem(IS_NEW_USER_KEY, 'true'); // Флаг нового пользователя

		// Перенаправляем на страницу онбординга
		navigate({ to: '/onboarding' });
	}

	return (
		<div className="min-h-screen flex bg-gray-900">
			{/* Левая панель - Маркетинговая информация */}
			<div className="hidden lg:flex lg:w-2/3 relative overflow-hidden items-center">
				{/* Размытый фон с книжными полками */}
				<div
					className="absolute inset-0 bg-cover bg-center"
					style={{
						backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%231f2937\'/%3E%3Cpath d=\'M10 20h80v60h-80z\' fill=\'%23374151\'/%3E%3Cpath d=\'M15 25h70v5h-70z\' fill=\'%234b5563\'/%3E%3Cpath d=\'M15 35h50v3h-50z\' fill=\'%234b5563\'/%3E%3Cpath d=\'M15 42h60v3h-60z\' fill=\'%234b5563\'/%3E%3Cpath d=\'M15 50h45v3h-45z\' fill=\'%234b5563\'/%3E%3C/svg%3E")',
						filter: 'blur(40px)',
						transform: 'scale(1.1)',
					}}
				/>
				<div className="relative z-10 w-full p-12 lg:p-16 text-white">
					<div className="max-w-2xl mx-auto h-full flex flex-col">
						{/* Контент - центрирован вертикально */}
						<div className="flex-1 flex flex-col justify-center space-y-10 lg:space-y-12">
							{/* Логотип */}
							<div className="mb-16 lg:mb-15">
								<div className="flex items-center gap-3">
									<div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/30">
										<svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
											<path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
										</svg>
									</div>
									<span className="text-3xl lg:text-4xl font-bold tracking-tight">ReadLevel</span>
								</div>
							</div>
							{/* Описание */}
							<p className="text-xl lg:text-2xl text-gray-200 leading-relaxed max-w-xl font-light">
								{t('marketing.description')}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Правая панель - Форма авторизации */}
			<div className="w-full lg:w-1/3 flex items-center justify-center p-8 bg-gray-900">
				<div className="w-full max-w-md">
					{/* Переключатель языка */}
					<div className="mb-4 flex justify-end">
						<LanguageSwitcher />
					</div>
					{/* Форма в темной карточке */}
					<div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
						{/* Заголовок формы */}
						<div className="mb-8">
							<h2 className="text-3xl font-bold text-white mb-2">{t('auth.welcomeBack')}</h2>
							<p className="text-gray-400">{t('auth.enterDetails')}</p>
						</div>

						<form className="space-y-6" onSubmit={handleSubmit}>
							{/* Email */}
							<Input
								type="email"
								label={t('auth.email')}
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder={t('auth.emailPlaceholder')}
								leftIcon={<EnvelopeIcon className="w-5 h-5" />}
								required
							/>

							{/* Password */}
							<div>
								<div className="flex items-center justify-between mb-2">
									<label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide">
										{t('auth.password')}
									</label>
									<button
										type="button"
										onClick={() => console.log('Forgot password')}
										className="text-sm text-blue-500 hover:text-blue-400"
									>
										{t('auth.forgotPassword')}
									</button>
								</div>
								<Input
									type={showPassword ? 'text' : 'password'}
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder={t('auth.passwordPlaceholder')}
									leftIcon={<LockClosedIcon className="w-5 h-5" />}
									rightIcon={
										<button
											type="button"
											onClick={() => setShowPassword(!showPassword)}
										>
											{showPassword ? (
												<EyeSlashIcon className="w-5 h-5" />
											) : (
												<EyeIcon className="w-5 h-5" />
											)}
										</button>
									}
									required
								/>
							</div>

							{error && (
								<div className="text-red-500 text-sm text-center">{error}</div>
							)}

							{/* Sign In Button */}
							<Button
								type="submit"
								className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
							>
								{t('auth.signIn')}
								<ArrowRightIcon className="w-5 h-5" />
							</Button>
						</form>

						{/* Разделитель */}
						<div className="relative my-6">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-gray-700"></div>
							</div>
							<div className="relative flex justify-center text-sm">
								<span className="px-2 bg-gray-800/50 text-gray-400">{t('auth.orSignInWith')}</span>
							</div>
						</div>

						{/* Социальные кнопки */}
						<div className="grid grid-cols-2 gap-3">
							<SocialButton
								icon={
									<svg className="w-5 h-5" viewBox="0 0 24 24">
										<path
											fill="currentColor"
											d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
										/>
										<path
											fill="currentColor"
											d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
										/>
										<path
											fill="currentColor"
											d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
										/>
										<path
											fill="currentColor"
											d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
										/>
									</svg>
								}
								label="Google"
								onClick={() => console.log('Google login')}
							/>
							<SocialButton
								icon={
									<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
										<path d="M17.05 3.54c-1.8 1.23-3.01 3.11-2.83 5.12.19 2.22 1.68 3.86 3.5 3.7 1.82-.16 3.01-1.7 2.83-3.72-.19-2.22-1.68-3.86-3.5-3.7zm.27 12.11c-1.68-.15-3.1.95-4.07.95-.99 0-2.4-1.01-3.96-1.01-2.05 0-3.94 1.2-5.25 2.9-2.25 2.7-1.95 7.5-1.35 9.95.38 1.55 1.66 3.25 2.95 3.15 1.2-.1 1.65-.7 3.1-.7 1.44 0 1.85.7 3.48.6 1.63-.1 2.68-1.5 3.06-3.05.64-2.6.89-5.15-.41-7.1-1.01-1.5-2.8-2.48-4.74-2.43z" />
									</svg>
								}
								label="Apple"
								onClick={() => console.log('Apple login')}
							/>
						</div>

						{/* Регистрация */}
						<div className="mt-6 text-center text-sm text-gray-400">
							{t('auth.noAccount')}{' '}
							<button
								type="button"
								onClick={handleRegister}
								className="text-blue-500 hover:text-blue-400 font-medium"
							>
								{t('auth.register')}
							</button>
						</div>
					</div>

					{/* Копирайт */}
					<div className="mt-8 text-center text-xs text-gray-500">
						{t('footer.copyright')}
					</div>
				</div>
			</div>
		</div>
	)
}

export const Route = createFileRoute('/')({
	component: AuthPage,
	// Временно: главная страница - авторизация
	// Когда будет API, здесь будет проверка авторизации и редирект
})