import clsx from 'clsx'

export function Title({ children, size = 'md-24', className }) {
	// mapping размеров на Tailwind-классы
	const sizeMap = {
		'xl-40': 'text-[40px] leading-[48px]',
		'lg-32': 'text-[32px] leading-[48px]',
		'md-24': 'text-[24px] leading-[32px]',
		'sm-18': 'text-[18px] leading-[24px]',
	}

	return (
		<p
			className={clsx(
				'font-[IBM Plex Sans] font-medium text-foreground',
				sizeMap[size],
				className,
			)}
		>
			{children}
		</p>
	)
}
