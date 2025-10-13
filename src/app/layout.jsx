import '@/styles/globals.css'

import { ThemeProvider } from 'next-themes'

import { ReduxProvider } from '@/providers/ReduxProvider'
import { Header } from '@/components/header'

export const metadata = {
	title: 'WordLoop',
	description: 'Приложение для изучения английского языка',
}

export default function RootLayout({ children }) {
	return (
		<html lang='ru' suppressHydrationWarning>
			<body className='antialiased'>
				<ThemeProvider
					attribute='class'
					defaultTheme='light'
					enableSystem={false}
				>
					<ReduxProvider>
						<Header />
						<main>{children}</main>
					</ReduxProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
