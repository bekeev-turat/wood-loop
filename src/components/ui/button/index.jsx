import clsx from 'clsx'
import Link from 'next/link'
import React from 'react'

/**
 * @param {variant} 'button' | 'border'
 * @param {link} если будет передан link это будет ссылка <Link>
 */

export function Button({
	children,
	className,
	link,
	variant = 'button',
	...props
}) {
	const button = ' rounded-xl border border-gray-300 '
	if (link) {
		return (
			<Link
				href={link}
				className={clsx(
					'w-full py-3 px-4 rounded-xl font-medium transition duration-300 active:scale-95 cursor-pointer text-center',
					variant === 'button' &&
						'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800',
					variant === 'border' &&
						'border border-gray-400 hover:bg-[var(--hover-1)] active:opacity-60',
					className,
				)}
				{...props}
			>
				{children}
			</Link>
		)
	} else {
		return (
			<button
				className={clsx(
					'w-full py-3 px-4 rounded-xl font-medium transition duration-300 active:scale-95 cursor-pointer text-center',
					variant === 'button' &&
						'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800',
					variant === 'border' &&
						'border border-gray-400 hover:bg-[var(--hover-1)] active:opacity-60',
					className,
				)}
				{...props}
			>
				{children}
			</button>
		)
	}
}
