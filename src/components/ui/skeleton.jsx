import clsx from 'clsx'
import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'

// keyframes анимации
const loading = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`

const StyledSkeleton = styled.div`
	position: relative;
	overflow: hidden;
	border-radius: 13px;
	background-color: rgb(213, 213, 213);

	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: linear-gradient(
			90deg,
			rgba(255, 255, 255, 0),
			rgba(255, 255, 255, 0.3),
			rgba(255, 255, 255, 0)
		);
		animation: ${loading} 1.5s infinite;
	}
`

export function Skeleton({ className, w, h, children, ...restProps }) {
	const width = typeof w === 'string' ? w : `${w}px`
	const height = typeof h === 'string' ? h : `${h}px`

	return (
		<StyledSkeleton
			style={{ width, height }}
			className={clsx(className)}
			{...restProps}
		>
			{children}
		</StyledSkeleton>
	)
}
