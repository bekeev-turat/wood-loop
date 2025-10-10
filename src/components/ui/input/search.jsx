'use client'

import { useRef, useState } from 'react'
import { Input } from './index'
import { useKeyboardNavigation } from '@/hooks'

export function SearchInput({
	onChange,
	onSelect,
	value,
	items,
	lengthFilters,
	initValue,
	...props
}) {
	const containerRef = useRef(null)

	const [isOpen, setIsOpen] = useState(false)

	const handleSelect = (val) => {
		onSelect(val)
		onChange('')
		setIsOpen(false)
	}

	const { activeIndex, handleKeyDown, resetIndex } = useKeyboardNavigation(
		items,
		handleSelect,
	)

	return (
		<div ref={containerRef} className='relative max-w-[366px]'>
			<div className='flex'>
				<Input
					variant='input'
					className='h-11 rounded-tr-none rounded-br-none'
					type='text'
					value={value}
					onFocus={() => setIsOpen(true)}
					onBlur={() => {
						setTimeout(() => setIsOpen(false), 150)
						resetIndex()
					}}
					onChange={(e) => {
						onChange(e.target.value)
						if (!isOpen) setTimeout(() => setIsOpen(true), 150)
						if (e.target.value.length === 0)
							setTimeout(() => setIsOpen(false), 150)
					}}
					onKeyDown={handleKeyDown}
					{...props}
				/>
				<button
					type='button'
					onMouseDown={() => {
						handleSelect(value)
						resetIndex()
					}}
					className='bg-amber-500 p-2.5 rounded-tr-lg rounded-br-lg cursor-pointer active:bg-amber-400 transition-colors duration-200'
				>
					Добавить
				</button>
			</div>

			{isOpen && items.length > 0 && (
				<div className='absolute left-0 top-full z-10 mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-lg'>
					{items.map((el, i) => (
						<span
							key={i}
							tabIndex={0}
							onMouseDown={(e) => {
								e.preventDefault()
								handleSelect(el)
								resetIndex()
							}}
							className={`block cursor-pointer px-3 py-2 transition-colors ${
								activeIndex === i
									? 'bg-gray-600'
									: 'hover:bg-[var(--color-hover)]'
							}`}
						>
							{el}
						</span>
					))}
				</div>
			)}
		</div>
	)
}
