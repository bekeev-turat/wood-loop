import React from 'react'
import clsx from 'clsx'

export const CalendarCell = ({
	date,
	dateStr,
	count,
	isRepeat,
	isFunctional,
	onToggle,
}) => {
	const getColor = (count) => {
		if (!count || count === 0) return 'bg-gray-300 text-gray-900'
		if (count <= 5) return 'bg-green-200 text-green-700'
		if (count <= 10) return 'bg-green-400 text-white'
		if (count <= 20) return 'bg-orange-400 text-white'
		return 'bg-red-400 text-white'
	}

	const handleClick = () => {
		if (!isFunctional) return
		onToggle(dateStr)
	}

	return (
		<div
			onClick={handleClick}
			className={clsx(
				'flex flex-col items-center justify-center rounded-xl p-2 h-15 transition duration-150 cursor-pointer select-none',
				isFunctional ? getColor(count) : 'bg-gray-400 text-gray-900',
				isRepeat && 'shadow-lg shadow-amber-500 scale-95 ring-2 ring-amber-400',
			)}
			title={
				isRepeat
					? `Повторение (${dateStr})`
					: count
					? `${count} слов`
					: 'Нет данных'
			}
		>
			<div className='font-semibold'>{date.date()}</div>
			{count > 0 && !isRepeat && <div className='text-xs'>{count} слов</div>}
		</div>
	)
}
