'use client'

import Dexie, { type Table } from 'dexie'
import { type SuccessLogData } from '~/types'

const STORAGE_LIMIT_BYTES = 50 * 1024 * 1024

export type ChatMessageRecord = {
	id: string
	createdAt: number
	role: 'user' | 'assistant'
	content: string
	imageDataUrl?: string
	successLogData?: SuccessLogData[]
	sizeBytes: number
}

type AccountMessage = ChatMessageRecord & { accountId: string }

class ChatDatabase extends Dexie {
	accountMessages!: Table<AccountMessage, [string, string]>

	constructor() {
		super('trackyChat')
		this.version(1).stores({ messages: 'id, createdAt' })
		// Legacy messages have no owner. Keep them out of every account's history.
		this.version(2).stores({ accountMessages: '[accountId+id], accountId' })
	}
}

const db = new ChatDatabase()
const accountMessages = (accountId: string) =>
	db.accountMessages.where('accountId').equals(accountId)

export const loadMessages = (accountId: string) =>
	accountMessages(accountId).sortBy('createdAt')

export const saveMessage = (accountId: string, message: ChatMessageRecord) =>
	db.transaction('rw', db.accountMessages, async () => {
		await db.accountMessages.put({ ...message, accountId })
		const records = await loadMessages(accountId)
		let usageBytes = records.reduce(
			(total, record) => total + record.sizeBytes,
			0
		)
		const prunedIds: string[] = []
		for (const record of records) {
			if (usageBytes <= STORAGE_LIMIT_BYTES) break
			await db.accountMessages.delete([accountId, record.id])
			usageBytes -= record.sizeBytes
			prunedIds.push(record.id)
		}
		return { prunedIds, usageBytes }
	})

export const updateMessage = (
	accountId: string,
	id: string,
	updates: Partial<Pick<ChatMessageRecord, 'content' | 'sizeBytes'>>
) =>
	db.transaction('rw', db.accountMessages, async () => {
		await db.accountMessages.update([accountId, id], updates)
		const records = await loadMessages(accountId)
		return {
			usageBytes: records.reduce((total, record) => total + record.sizeBytes, 0)
		}
	})

export const clearMessages = (accountId: string) =>
	accountMessages(accountId).delete()
