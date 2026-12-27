import 'server-only'
import { db } from '~/server/db'
import { consumption, food } from '~/server/db/schema'
import { eq, and, gte, lt } from 'drizzle-orm'
import { calculateNutritionalNeeds } from '~/lib/calculations'
import { nutritionPeriod } from '~/lib/nutrition-period'
import { type NutritionMetricsPerDay } from '~/types'
import { type UserProfile } from '~/types/profile'
import { cacheLife, cacheTag } from 'next/cache'

export async function getUserNutritionMetrics(
	userId: string,
	userMetadata: UserProfile
) {
	return getWeeklyNutrition(
		userId,
		userMetadata,
		nutritionPeriod(new Date()).day.toISOString()
	)
}

async function getWeeklyNutrition(
	userId: string,
	userMetadata: UserProfile,
	dayKey: string
) {
	'use cache'

	cacheLife('max')
	cacheTag('nutrition')

	const nutritionMeatrics = calculateNutritionalNeeds(userMetadata)
	const { week, end, weekday: todayIdx } = nutritionPeriod(new Date(dayKey))
	const result = await db
		.select({
			portion: consumption.portion,
			createdAt: consumption.createdAt,
			servingSize: food.servingSize,
			kcal: food.kcal,
			protein: food.protein,
			carbs: food.carbs,
			fat: food.fat
		})
		.from(consumption)
		.innerJoin(food, eq(consumption.foodId, food.id))
		.where(
			and(
				eq(consumption.userId, userId),
				gte(consumption.createdAt, week),
				lt(consumption.createdAt, end)
			)
		)

	const nutritionMeatricsPerDay: NutritionMetricsPerDay = {}
	Array.from({ length: 7 }).forEach((_, index) => {
		nutritionMeatricsPerDay[index] = structuredClone(nutritionMeatrics)
	})

	result.forEach(
		({ portion, createdAt, servingSize, kcal, protein, carbs, fat }) => {
			const calories = (Number(portion) / Number(servingSize)) * Number(kcal)
			const proteinConsumed =
				(Number(portion) / Number(servingSize)) * Number(protein)
			const carbsConsumed =
				(Number(portion) / Number(servingSize)) * Number(carbs)
			const fatsConsumed = (Number(portion) / Number(servingSize)) * Number(fat)

			const day = (createdAt.getUTCDay() + 6) % 7
			if (day > todayIdx) return
			const nutrition =
				nutritionMeatricsPerDay[day] ?? structuredClone(nutritionMeatrics)

			nutrition.calories.consumed += calories
			nutrition.protein.consumed += proteinConsumed
			nutrition.carbs.consumed += carbsConsumed
			nutrition.fats.consumed += fatsConsumed
		}
	)

	return nutritionMeatricsPerDay
}

export async function getTodayNutritionMetrics(
	userId: string,
	userMetadata: UserProfile
) {
	return getDailyNutrition(
		userId,
		userMetadata,
		nutritionPeriod(new Date()).day.toISOString()
	)
}

async function getDailyNutrition(
	userId: string,
	userMetadata: UserProfile,
	dayKey: string
) {
	'use cache'

	cacheLife('max')
	cacheTag('nutrition')

	const todaynutritionMetrics = calculateNutritionalNeeds(userMetadata)
	const { day, end } = nutritionPeriod(new Date(dayKey))
	try {
		const result = await db
			.select({
				portion: consumption.portion,
				servingSize: food.servingSize,
				kcal: food.kcal,
				protein: food.protein,
				carbs: food.carbs,
				fat: food.fat
			})
			.from(consumption)
			.innerJoin(food, eq(consumption.foodId, food.id))
			.where(
				and(
					eq(consumption.userId, userId),
					gte(consumption.createdAt, day),
					lt(consumption.createdAt, end)
				)
			)

		result.forEach(({ portion, servingSize, kcal, protein, carbs, fat }) => {
			const calories = (Number(portion) / Number(servingSize)) * Number(kcal)
			const proteinConsumed =
				(Number(portion) / Number(servingSize)) * Number(protein)
			const carbsConsumed =
				(Number(portion) / Number(servingSize)) * Number(carbs)
			const fatsConsumed = (Number(portion) / Number(servingSize)) * Number(fat)

			todaynutritionMetrics.calories.consumed += calories
			todaynutritionMetrics.protein.consumed += proteinConsumed
			todaynutritionMetrics.fats.consumed += fatsConsumed
			todaynutritionMetrics.carbs.consumed += carbsConsumed
		})

		return todaynutritionMetrics
	} catch (error) {
		console.error(error)
		return todaynutritionMetrics
	}
}
