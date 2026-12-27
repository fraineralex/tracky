'use client'

import { useRef, useState } from 'react'
import { confirmAIEntry, undoAIEntry } from '~/app/ai/_actions'
import { type AIEntryProposal } from '~/app/ai/types'
import { type Locale } from '~/i18n-config'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'

export function AIEntryReview({
	proposal,
	locale,
	onDismiss
}: {
	proposal: AIEntryProposal
	locale: Locale
	onDismiss: () => void
}) {
	const { entry } = proposal
	const spanish = locale === 'es'
	const [amount, setAmount] = useState(() =>
		String(
			entry.intent === 'consumption'
				? entry.portion ?? ''
				: entry.intent === 'exercise'
					? entry.duration ?? ''
					: ''
		)
	)
	const [busy, setBusy] = useState(false)
	const [saved, setSaved] = useState(false)
	const [error, setError] = useState('')
	const inFlight = useRef(false)
	const title =
		entry.intent === 'exercise'
			? entry.category
			: entry.intent === 'food'
				? spanish
					? entry.nameEs
					: entry.name
				: spanish
					? entry.foodNameEs ?? entry.foodName
					: entry.foodName
	const fieldId = 'amount-' + proposal.id
	const label =
		entry.intent === 'consumption'
			? spanish
				? 'Porción (g)'
				: 'Portion (g)'
			: spanish
				? 'Duración (min)'
				: 'Duration (min)'

	const save = async () => {
		if (inFlight.current || saved) return
		inFlight.current = true
		setBusy(true)
		setError('')
		try {
			const updatedEntry =
				entry.intent === 'consumption'
					? { ...entry, portion: Number(amount) }
					: entry.intent === 'exercise'
						? { ...entry, duration: Number(amount) }
						: entry
			const result = await confirmAIEntry(
				{ ...proposal, entry: updatedEntry },
				locale
			)
			if (result.saved) setSaved(true)
			else
				setError(
					result.messages[0]?.content ??
						(spanish
							? 'Revisa los datos e inténtalo de nuevo.'
							: 'Check the entry and try again.')
				)
		} catch {
			setError(
				spanish
					? 'No se pudo guardar. Puedes reintentar.'
					: 'Could not save. You can retry.'
			)
		} finally {
			inFlight.current = false
			setBusy(false)
		}
	}

	const undo = async () => {
		if (inFlight.current || entry.intent === 'food') return
		inFlight.current = true
		setBusy(true)
		setError('')
		try {
			if (await undoAIEntry(proposal.id, entry.intent)) onDismiss()
		} catch {
			setError(spanish ? 'No se pudo deshacer.' : 'Could not undo this entry.')
		} finally {
			inFlight.current = false
			setBusy(false)
		}
	}

	return (
		<Card>
			<CardHeader className='p-4 pb-3'>
				<p className='text-xs font-medium text-muted-foreground'>
					{saved
						? spanish
							? 'Entrada guardada'
							: 'Entry saved'
						: spanish
							? 'Revisa la sugerencia'
							: 'Review the suggestion'}
				</p>
				<CardTitle>
					{title ??
						(spanish ? 'Entrada sin identificar' : 'Unidentified entry')}
				</CardTitle>
			</CardHeader>
			<CardContent className='p-4 pt-0'>
				<form
					className='space-y-3'
					onSubmit={event => {
						event.preventDefault()
						void save()
					}}
				>
					{entry.intent !== 'food' && (
						<div className='space-y-1.5'>
							<Label htmlFor={fieldId}>{label}</Label>
							<Input
								id={fieldId}
								type='number'
								inputMode='decimal'
								min='0.01'
								max={entry.intent === 'exercise' ? 1440 : 10000}
								step='0.01'
								required
								value={amount}
								disabled={busy || saved}
								onChange={event => setAmount(event.target.value)}
							/>
						</div>
					)}
					{entry.intent !== 'exercise' &&
						entry.macrosPer100g?.kcalPer100g != null &&
						!saved && (
							<p className='text-xs text-muted-foreground'>
								{spanish ? 'Estimación de la IA' : 'AI estimate'} ·{' '}
								{Math.round(
									entry.macrosPer100g.kcalPer100g *
										(entry.intent === 'consumption' ? Number(amount) / 100 : 1)
								)}{' '}
								kcal{entry.intent === 'food' ? ' / 100 g' : ''}
							</p>
						)}
					{error && (
						<p role='alert' className='text-sm text-destructive'>
							{error}
						</p>
					)}
					<div className='flex flex-wrap gap-2'>
						{!saved && (
							<Button type='submit' size='sm' disabled={busy || !title}>
								{spanish ? 'Confirmar' : 'Confirm'}
							</Button>
						)}
						{saved && entry.intent !== 'food' && (
							<Button
								type='button'
								variant='outline'
								size='sm'
								disabled={busy}
								onClick={() => {
									void undo()
								}}
							>
								{spanish ? 'Deshacer' : 'Undo'}
							</Button>
						)}
						<Button
							type='button'
							variant='ghost'
							size='sm'
							disabled={busy}
							onClick={onDismiss}
						>
							{saved
								? spanish
									? 'Cerrar'
									: 'Done'
								: spanish
									? 'Descartar'
									: 'Dismiss'}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	)
}
