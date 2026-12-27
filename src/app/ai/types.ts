import { type ReviewEntry } from './_actions'
import { type SuccessLogData } from '~/types'

export interface Message {
	role: 'user' | 'assistant'
	content: string
	image?: {
		dataUrl: string
		mimeType: string
	}
	successLogData?: SuccessLogData[]
	proposals?: AIEntryProposal[]
	clientTime?: string
	id?: string
	createdAt?: string
	sizeBytes?: number
}

export type DescribeImageInput = {
	dataUrl: string
	mimeType: string
	locale?: string
}

export type PersistedMessage = Message & {
	id: string
	createdAt: string
}

export type AIEntryProposal = {
	id: string
	clientTime: string
	entry: ReviewEntry
}
