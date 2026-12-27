import { expect, it } from 'vitest'
import { nutritionPeriod } from './nutrition-period'

it('starts a new nutrition week at midnight UTC on Monday', () => {
	const monday = nutritionPeriod(new Date('2026-12-28T00:00:00Z'))
	expect(monday.week.toISOString()).toBe('2026-12-28T00:00:00.000Z')
	expect(monday.weekday).toBe(0)
	const sunday = nutritionPeriod(new Date('2026-12-27T23:59:59Z'))
	expect(sunday.week.toISOString()).toBe('2026-12-21T00:00:00.000Z')
	expect(sunday.weekday).toBe(6)
	expect(sunday.end).toEqual(monday.day)
})
