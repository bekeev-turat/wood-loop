'use client'

import React, { useEffect } from 'react'
import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import { Button } from '../ui/button'
import { CalendarGrid } from './calendar-grid'

dayjs.extend(isoWeek)

/**
 * Основной компонент календаря
 * @param {string | Date} startDate — стартовая дата
 * @param {object} stats — статистика по датам { 'YYYY-MM-DD': { count: number, saved: number } }
 * @param {string[]} selectedDays — выбранные дни для повторения
 * @param {function} setSelectedDays — функция для обновления выбранных дней
 */
export const Calendar = ({
	startDate,
	stats,
	selectedDays,
	setSelectedDays,
}) => {
	const start = dayjs(startDate)

	// Определяем понедельник недели, в которой находится startDate
	const firstDay = start.isoWeekday(1)
	const days = Array.from({ length: 35 }, (_, i) => firstDay.add(i, 'day'))
	const functionalDates = Array.from({ length: 28 }, (_, i) =>
		start.add(i, 'day').format('YYYY-MM-DD'),
	)

	// Обработчик клика по дню
	const handleToggleDay = (dateStr) => {
		if (!setSelectedDays) return

		setSelectedDays((prev) =>
			prev.includes(dateStr)
				? prev.filter((d) => d !== dateStr)
				: [...prev, dateStr],
		)
	}

	// Очистка выбранных дней
	const handleClear = () => {
		if (!setSelectedDays) return
		setSelectedDays([])
	}

	return (
		<div className='space-y-4'>
			{/* кнопка очистки */}
			<div className='flex justify-between items-center'>
				<h3 className='font-semibold textlg'>📅 План повторений</h3>
				<Button variant='border' className='max-w-40' onClick={handleClear}>
					Очистить
				</Button>
			</div>

			{/* сетка календаря */}
			<CalendarGrid
				days={days}
				stats={stats}
				repeatDays={selectedDays}
				functionalDates={functionalDates}
				onToggleDay={handleToggleDay}
			/>
		</div>
	)
}
