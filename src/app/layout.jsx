import '@/styles/globals.css'

import { ReduxProvider } from '@/providers/ReduxProvider'
import { Header } from '@/components/header'

export const metadata = {
	title: 'WordLoop',
	description: 'Приложение для изучения английского языка',
}

export default function RootLayout({ children }) {
	return (
		<html lang='ru'>
			<body className='antialiased'>
				<ReduxProvider>
					<Header />
					<main>{children}</main>
				</ReduxProvider>
			</body>
		</html>
	)
}
