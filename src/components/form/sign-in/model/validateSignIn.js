export function validateSignIn(data) {
	let newErrors = {}

	if (!data.email) {
		newErrors.email = 'Введите email'
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
		newErrors.email = 'Некорректный email'
	}
	if (!data.password) {
		newErrors.password = 'Введите пароль'
	} else if (data.password.length < 6) {
		newErrors.password = 'Пароль должен быть не менее 6 символов'
	}

	if (!data.policies) {
		newErrors.policies = 'Согласитесь с условиями соглашения'
	}

	return newErrors
}
