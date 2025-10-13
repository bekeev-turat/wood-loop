'use client'

import { useEffect, useMemo, useState } from 'react'
import { Calendar } from '../calendar'
import { useUserWords } from '@/hooks'

export default function WordCalendar({
	userId,
	selectedDays,
	setSelectedDays,
}) {
	const { getWordStats } = useUserWords(userId || 'mock-user')
	const [stats, setStats] = useState({})

	const startDate = useMemo(() => new Date(), [])
	const endDate = useMemo(() => {
		const d = new Date()
		d.setDate(d.getDate() + 28)
		return d
	}, [])

	useEffect(() => {
		if (!userId) return
		const fetchStats = async () => {
			const stats = await getWordStats(startDate, endDate)
			setStats(stats)
		}
		fetchStats()
	}, [userId])

	return (
			<Calendar
				startDate={startDate}
				stats={stats}
				selectedDays={selectedDays}
				setSelectedDays={setSelectedDays}
			/>
	)
}
