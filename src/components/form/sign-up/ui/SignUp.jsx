import React from 'react'
import s from './SignUp.module.scss'
import { Text, Title } from '@shared/components/ui/Text'
import { useScreenWidth } from '@shared/lub/useScreenWidth'
import { AppLink } from '@shared/components/ui/AppLink'
import { Input } from '@shared/components/ui/input'
import { AppButton } from '@shared/components/ui/button'
import GoogleIcon from '@shared/assets/icons/GoogleIcon'
import { Checkbox } from '@shared/components/ui/input'
import { Space } from '@shared/components/ui/Space'
import { InputSelect } from '@shared/components/ui/input/ui/InputSelect/InputSelect'
import { PasswordInput } from '@shared/components/ui/input/ui/PasswordInput/PasswordInput'
// import { validateSignUp } from '../model/validateSignUp'
import { SignUpForm } from './SignUpForm/SignUpForm'
import { useRegisterUserMutation } from '../api'

export function SignUp() {
	const { isMobile } = useScreenWidth()
	const [registerUser] = useRegisterUserMutation()

	return (
		<div className={s.wrapper}>
			<Title size={isMobile ? 'sm-18' : 'xl-36'}>Зарегистрироваться </Title>
			<Space h={5} />
			<div className={s.subLink}>
				<Text size={'sm-14'}> У вас уже есть учетная запись?</Text>
				<AppLink link={'/auth/login'} color={'blue'}>
					Войти
				</AppLink>
			</div>
			<Space h={30} />
			<SignUpForm onSubmit={(value) => registerUser(value)} />
		</div>
	)
}
