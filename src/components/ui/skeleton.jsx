import clsx from 'clsx'
import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'

// Анимация блика
const loading = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`

// styled.div с фильтрацией пропа radius
const StyledSkeleton = styled('div', {
	shouldForwardProp: (prop) => prop !== 'radius',
})(({ radius }) => ({
	position: 'relative',
	overflow: 'hidden',
	borderRadius: radius || '13px',
	backgroundColor: 'var(--skeleton-bg, rgb(213, 213, 213))',
	'.dark &': {
		backgroundColor: 'var(--skeleton-bg-dark, rgb(40, 40, 40))',
	},
	'&::after': {
		content: '""',
		position: 'absolute',
		top: 0,
		left: 0,
		width: '100%',
		height: '100%',
		background:
			'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.3), rgba(255,255,255,0))',
		animation: `${loading} 1.5s infinite`,
	},
	'.dark &::after': {
		background:
			'linear-gradient(90deg, rgba(0,0,0,0), rgba(255,255,255,0.08), rgba(0,0,0,0))',
	},
}))

export function Skeleton({
	className,
	w,
	h,
	radius,
	style,
	children,
	...rest
}) {
	const width = typeof w === 'string' ? w : `${w}px`
	const height = typeof h === 'string' ? h : `${h}px`

	return (
		<StyledSkeleton
			style={{ width, height, ...style }}
			className={clsx(className)}
			radius={radius}
			{...rest}
		>
			{children}
		</StyledSkeleton>
	)
}
