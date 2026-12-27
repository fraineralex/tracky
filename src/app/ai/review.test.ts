import { beforeEach, describe, expect, it, vi } from 'vitest'
import { confirmAIEntry, describeEntryImage, logHealthAI } from './_actions'

const {
	auth,
	currentUser,
	generateObject,
	insert,
	deleteEntry,
	resolveProfile
} = vi.hoisted(() => ({
	auth: vi.fn(),
	currentUser: vi.fn(),
	generateObject: vi.fn(),
	insert: vi.fn(),
	deleteEntry: vi.fn(),
	resolveProfile: vi.fn()
}))

vi.mock('server-only', () => ({}))
vi.mock('@clerk/nextjs/server', () => ({ auth, currentUser }))
vi.mock('ai', () => ({ generateObject }))
vi.mock('@ai-sdk/google', () => ({ google: vi.fn() }))
vi.mock('~/server/db', () => ({ db: { insert, delete: deleteEntry } }))
vi.mock('~/server/user-profile', () => ({ resolveUserProfile: resolveProfile }))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn(), updateTag: vi.fn() }))

describe('AI entry review', () => {
	beforeEach(() => {
		vi.resetAllMocks()
		auth.mockResolvedValue({ userId: 'test-user' })
		currentUser.mockResolvedValue({ id: 'test-user', publicMetadata: {} })
	})

	it('returns a meal proposal without saving a catalog or diary entry', async () => {
		generateObject.mockResolvedValue({
			object: {
				entries: [
					{
						intent: 'consumption',
						foodName: 'Banana',
						foodNameEs: 'Guineo',
						portion: 120
					}
				]
			}
		})

		const response = await logHealthAI(
			[{ role: 'user', content: 'A banana' }],
			{ locale: 'es' }
		)
		expect(response.at(-1)?.proposals?.[0]?.entry).toMatchObject({
			intent: 'consumption',
			foodName: 'Banana',
			portion: 120
		})
		expect(insert).not.toHaveBeenCalled()
		expect(resolveProfile).not.toHaveBeenCalled()
	})

	it('rejects invalid edited portions before touching the database', async () => {
		const result = await confirmAIEntry(
			{
				id: '11111111-1111-4111-8111-111111111111',
				clientTime: '2026-12-27T12:00:00Z',
				entry: {
					intent: 'consumption',
					foodName: 'Banana',
					foodNameEs: 'Guineo',
					mealGroup: 'snack',
					portion: 0
				}
			},
			'en'
		)
		expect(result.saved).toBe(false)
		expect(insert).not.toHaveBeenCalled()
		expect(resolveProfile).not.toHaveBeenCalled()
	})

	it('never calls the image model without a session or with mismatched MIME types', async () => {
		const payload = {
			dataUrl: 'data:image/jpeg;base64,AAAA',
			mimeType: 'image/jpeg'
		}
		auth.mockResolvedValueOnce({ userId: null })
		await describeEntryImage(payload)
		await describeEntryImage({ ...payload, mimeType: 'image/webp' })
		expect(generateObject).not.toHaveBeenCalled()
	})
})
