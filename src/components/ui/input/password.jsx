'use client'

import React, { useState } from 'react'
import clsx from 'clsx'

/**
 * @param {isError} boolean
 */

export const InputPassword = ({ isError, className, ...props }) => {
	const [visible, setVisible] = useState(false)

	return (
		<div className='relative w-full'>
			<input
				type={visible ? 'text' : 'password'}
				className={clsx(
					'w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-200',
					isError
						? 'border-red-500 focus:ring-red-400'
						: 'border-gray-300 focus:ring-indigo-400 ',
					className,
				)}
				{...props}
			/>
			<button
				type='button'
				onClick={() => setVisible((prev) => !prev)}
				className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700'
			>
				{visible ? 'Скрыть' : 'Показать'}
			</button>
		</div>
	)
}
