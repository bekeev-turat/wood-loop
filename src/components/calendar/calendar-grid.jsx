import React from 'react'
import { CalendarCell } from './calendar-cell'

export const CalendarGrid = ({
	days,
	stats,
	repeatDays,
	functionalDates,
	onToggleDay,
}) => {
	return (
		<div className='grid grid-cols-7 gap-2'>
			{days.map((day) => {
				const dateStr = day.format('YYYY-MM-DD')
				const count = stats[dateStr]?.count ?? 0
				const isRepeat = repeatDays.includes(dateStr)
				const isFunctional = functionalDates.includes(dateStr)

				return (
					<CalendarCell
						key={dateStr}
						date={day}
						dateStr={dateStr}
						count={count}
						isRepeat={isRepeat}
						isFunctional={isFunctional}
						onToggle={onToggleDay}
					/>
				)
			})}
		</div>
	)
}
