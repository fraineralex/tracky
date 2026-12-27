export function nutritionPeriod(instant: Date) {
	const day = new Date(instant.toISOString().slice(0, 10))
	const weekday = (day.getUTCDay() + 6) % 7
	const week = new Date(day)
	week.setUTCDate(week.getUTCDate() - weekday)
	const end = new Date(day)
	end.setUTCDate(end.getUTCDate() + 1)
	return { day, week, end, weekday }
}
