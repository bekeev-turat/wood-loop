import React, { useState } from 'react'
import s from './SignUpForm.module.scss'
import { validateSignUp } from '../../model/validateSignUp'
import { Input, InputSelect } from '@shared/components/ui/input'
import { PasswordInput } from '@shared/components/ui/input/ui/PasswordInput/PasswordInput'
import { Checkbox } from '@modules/admin/shared/components/ui/input/ui/Checkbox/Checkbox'
import { Space } from '@shared/components/ui/Space'
import { AppButton } from '@shared/components/ui/button'
import GoogleIcon from '@shared/assets/icons/GoogleIcon'
import { useNavigate } from 'react-router-dom'

export function SignUpForm({ onSubmit }) {
	const navigate = useNavigate()

	const [policies, setPolicies] = useState(false)
	const [secondPassword, setSecondPassword] = useState('')
	const [errors, setErrors] = useState({})
	const [form, setForm] = useState({
		email: '',
		username: '',
		phone: '',
		age: '',
		gender: '',
		password: '',
	})

	const handleChangeInput = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value,
		}))
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		const newErrors = validateSignUp({ ...form, secondPassword, policies })
		if (Object.keys(newErrors).length === 0) {
			onSubmit(form)
			setForm({
				email: '',
				username: '',
				phone: '',
				age: '',
				gender: '',
				password: '',
			})
		} else {
			setErrors(newErrors)
		}
	}

	return (
		<form onSubmit={handleSubmit} className={s.form}>
			{errors?.username && <p className={s.error}>{errors.username}</p>}

			<Input
				type='text'
				max={10}
				value={form.username}
				onChange={(e) => handleChangeInput('username', e.target.value)}
				placeholder='Ваша учетная запись*'
				isError={!!errors.username}
			/>
			<Space h={20} />

			<Input
				type='email'
				value={form.email}
				onChange={(e) => handleChangeInput('email', e.target.value)}
				placeholder='Ваша учетная запись*'
				isError={!!errors.email}
			/>
			<Space h={20} />

			{errors?.phone && <p className={s.error}>{errors.phone}</p>}

			<Input
				type='tel'
				value={form.phone}
				onChange={(e) => handleChangeInput('phone', e.target.value)}
				placeholder='Ваша телефон*'
				isError={!!errors.phone}
			/>

			<Space h={20} />
			{errors?.password && <p className={s.error}>{errors.password}</p>}

			<PasswordInput
				value={form.password}
				onChange={(e) => handleChangeInput('password', e.target.value)}
				isError={!!errors.password}
			/>

			<Space h={20} />

			{errors?.secondPassword && (
				<p className={s.error}>{errors.secondPassword}</p>
			)}
			<PasswordInput
				value={secondPassword}
				onChange={(e) => setSecondPassword(e.target.value)}
				placeholder='Подтвердите пароль*'
				isError={!!errors.secondPassword}
			/>

			<Space h={20} />

			<div className={s.flex}>
				{errors?.gender && <p className={s.error}>{errors.gender}</p>}

				<InputSelect
					onChange={(value) => handleChangeInput('gender', value)}
					defaultValue={'Пол'}
					options={['Мужчина', 'Женщина']}
				/>

				{errors?.age && <p className={s.error}>{errors.age}</p>}

				<Input
					type='number'
					value={form.age}
					onChange={(e) => handleChangeInput('age', e.target.value)}
					placeholder='Возраст'
				/>
			</div>
			<Space h={10} />

			<div className={s.line}>
				<hr />
				<span>или</span>
				<hr />
			</div>
			<Space h={10} />

			<AppButton type={'button'} className={s.google} variant={'border'}>
				<GoogleIcon />
				Войти с помощью Google
			</AppButton>

			<Space h={10} />

			<Checkbox
				checked={policies}
				onChange={() => setPolicies((prev) => !prev)}
				error={!!errors.policies}
			>
				Я согласен с условиями и политикой.
			</Checkbox>

			<Space h={30} />

			<AppButton variant={'button'}>Войти</AppButton>
			<Space h={20} />

			<AppButton
				onClick={() => navigate(-1)}
				type={'button'}
				variant={'border'}
			>
				Назад
			</AppButton>
		</form>
	)
}
