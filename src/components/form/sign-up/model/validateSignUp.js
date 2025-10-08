export function validateSignUp(data) {
	let newErrors = {}

	if (!data.username) newErrors.username = 'Введите имя пользователя'
	if (!data.email) {
		newErrors.email = 'Введите email'
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
		newErrors.email = 'Некорректный email'
	}
	if (!data.phone) {
		newErrors.phone = 'Введите номер телефона'
	} else if (!/^\d{10,15}$/.test(data.phone)) {
		newErrors.phone = 'Некорректный номер телефона'
	}
	if (!data.password) {
		newErrors.password = 'Введите пароль'
	} else if (data.password.length < 6) {
		newErrors.password = 'Пароль должен быть не менее 6 символов'
	} else if (data.secondPassword !== data.password) {
		newErrors.secondPassword = 'Пароль не коректен'
	}

	if (!data.policies) {
		newErrors.policies = 'Согласитесь с условиями соглашения'
	}

	return newErrors
}
