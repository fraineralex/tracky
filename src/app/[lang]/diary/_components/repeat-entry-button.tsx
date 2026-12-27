'use client'

import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '~/components/ui/button'
import { useDictionary } from '~/components/providers/dictionary-provider'
import { repeatDiaryEntry } from '../_actions'

export function RepeatEntryButton({
	id,
	type
}: {
	id: string
	type: 'meal' | 'exercise'
}) {
	const { locale } = useDictionary()
	const spanish = locale === 'es'
	const retryId = useRef<string | null>(null)
	const inFlight = useRef(false)
	const [busy, setBusy] = useState(false)

	const repeat = async () => {
		if (inFlight.current) return
		inFlight.current = true
		setBusy(true)
		try {
			retryId.current ??= crypto.randomUUID()
			const saved = await repeatDiaryEntry({
				sourceId: id,
				newId: retryId.current,
				type
			})
			if (!saved) throw new Error('Entry unavailable')
			retryId.current = null
			toast.success(
				spanish ? 'Añadido al diario de hoy' : 'Added to today’s diary'
			)
		} catch {
			toast.error(
				spanish ? 'No se pudo repetir la entrada' : 'Could not repeat the entry'
			)
		} finally {
			inFlight.current = false
			setBusy(false)
		}
	}

	return (
		<Button
			type='button'
			variant='outline'
			size='sm'
			className='mt-3 gap-2'
			disabled={busy}
			onClick={() => {
				void repeat()
			}}
		>
			<RotateCcw aria-hidden='true' size={14} />
			{spanish ? 'Repetir hoy' : 'Repeat today'}
		</Button>
	)
}
