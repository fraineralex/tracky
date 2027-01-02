'use server'

import { auth } from '@clerk/nextjs/server'
import { and, eq } from 'drizzle-orm'
import { revalidatePath, updateTag } from 'next/cache'
import { z } from 'zod'
import { db } from '~/server/db'
import { consumption, exercise } from '~/server/db/schema'

const repeatSchema = z.object({
	sourceId: z.string().uuid(),
	newId: z.string().uuid(),
	type: z.enum(['meal', 'exercise'])
})

export async function repeatDiaryEntry(input: z.infer<typeof repeatSchema>) {
	const { userId } = await auth()
	const request = repeatSchema.safeParse(input)
	if (
		!userId ||
		!request.success ||
		request.data.newId === request.data.sourceId
	)
		return false

	const { sourceId, newId, type } = request.data
	if (type === 'meal') {
		const [source] = await db
			.select({
				foodId: consumption.foodId,
				portion: consumption.portion,
				unit: consumption.unit,
				mealGroup: consumption.mealGroup
			})
			.from(consumption)
			.where(and(eq(consumption.id, sourceId), eq(consumption.userId, userId)))
			.limit(1)
		if (!source) return false

		await db
			.insert(consumption)
			.values({ ...source, id: newId, userId })
			.onConflictDoNothing({ target: consumption.id })
		const [saved] = await db
			.select({ id: consumption.id })
			.from(consumption)
			.where(and(eq(consumption.id, newId), eq(consumption.userId, userId)))
			.limit(1)
		if (!saved) return false
		updateTag('nutrition')
		updateTag('food')
		revalidatePath('/[lang]/food', 'page')
	} else {
		const [source] = await db
			.select({
				categoryId: exercise.categoryId,
				duration: exercise.duration,
				effort: exercise.effort,
				energyBurned: exercise.energyBurned,
				diaryGroup: exercise.diaryGroup
			})
			.from(exercise)
			.where(and(eq(exercise.id, sourceId), eq(exercise.userId, userId)))
			.limit(1)
		if (!source) return false

		await db
			.insert(exercise)
			.values({ ...source, id: newId, userId })
			.onConflictDoNothing({ target: exercise.id })
		const [saved] = await db
			.select({ id: exercise.id })
			.from(exercise)
			.where(and(eq(exercise.id, newId), eq(exercise.userId, userId)))
			.limit(1)
		if (!saved) return false
		revalidatePath('/[lang]/exercise', 'page')
	}

	updateTag('resume-streak')
	revalidatePath('/[lang]/dashboard', 'page')
	revalidatePath('/[lang]/diary', 'page')
	return true
}
