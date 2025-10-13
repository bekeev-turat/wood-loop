import { clsx } from 'clsx'

export const Input = ({
	type = 'text',
	variant = 'input',
	isError,
	className,
	...props
}) => {
	return (
		<input
			className={clsx(
				'w-full px-4 py-2 border rounded-xl outline-none transition-colors duration-200',
				variant === 'input' &&
					'border border-[var(--border)] bg-[var(--color-bg-tertiary)]',

				variant === 'border' &&
					'border-gray-300 focus:ring-indigo-200 focus:ring-2',
				isError && 'border-red-500 focus:ring-red-400',
				type === 'number' &&
					'appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:m-0',

				className,
			)}
			{...props}
		/>
	)
}
