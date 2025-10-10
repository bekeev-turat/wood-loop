/**
 * @param {string} bgColor 'secondary' | 'primary'
 */

export function BgWrapper({ children, bgColor = 'secondary' }) {
	if (bgColor === 'primary') {
		return (
			<div className='bg-[var(--color-bg-primary)] max-w-5xl mx-auto py-6 px-2.5'>
				{children}
			</div>
		)
	} else {
		return (
			<div className='bg-[var(--color-bg-secondary)]'>
				<div className='max-w-5xl mx-auto py-6 px-2.5'>{children}</div>
			</div>
		)
	}
}
