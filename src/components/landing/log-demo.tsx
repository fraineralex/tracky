'use client'

import { useState } from 'react'
import { BookOpen, Dumbbell, Utensils } from 'lucide-react'
import { Button } from '~/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '~/components/ui/card'
import { type Locale } from '~/i18n-config'
import { GetStartedButton } from './get-started'

const text = {
	en: {
		title: 'Try the Tracky diary',
		intro:
			'Practice with sample entries. This demo stays on this page and needs no account.',
		meal: 'Chicken, rice and beans',
		workout: 'Strength training',
		portion: 'Portion in grams',
		duration: 'Duration in minutes',
		choose: 'Choose a sample entry',
		review: 'Review your entry',
		save: 'Add to demo diary',
		diary: 'Demo diary',
		empty: 'Your sample entries will appear here.',
		undo: 'Undo',
		grams: 'g',
		minutes: 'min'
	},
	es: {
		title: 'Prueba el diario de Tracky',
		intro:
			'Practica con entradas de ejemplo. La demo funciona en esta página y no requiere cuenta.',
		meal: 'Pollo, arroz y habichuelas',
		workout: 'Entrenamiento de fuerza',
		portion: 'Porción en gramos',
		duration: 'Duración en minutos',
		choose: 'Elige una entrada de ejemplo',
		review: 'Revisa tu entrada',
		save: 'Añadir al diario de prueba',
		diary: 'Diario de prueba',
		empty: 'Aquí aparecerán tus entradas de ejemplo.',
		undo: 'Deshacer',
		grams: 'g',
		minutes: 'min'
	}
}

type EntryKind = 'meal' | 'workout'
type Entry = { id: string; kind: EntryKind; amount: number }

export function LogDemo({ locale }: { locale: Locale }) {
	const t = locale === 'es' ? text.es : text.en
	const [kind, setKind] = useState<EntryKind>('meal')
	const [amount, setAmount] = useState('350')
	const [entries, setEntries] = useState<Entry[]>([])
	const amountLabel = kind === 'meal' ? t.portion : t.duration

	return (
		<section className='mx-auto w-full max-w-4xl py-10 sm:py-16'>
			<h1 className='font-serif text-4xl font-semibold tracking-tight sm:text-5xl'>
				{t.title}
			</h1>
			<p className='mt-3 max-w-xl text-muted-foreground'>{t.intro}</p>
			<div className='mt-8 grid items-start gap-5 md:grid-cols-2'>
				<Card>
					<CardHeader>
						<CardTitle>{t.choose}</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='flex flex-wrap gap-2'>
							{(['meal', 'workout'] as const).map(option => {
								const Icon = option === 'meal' ? Utensils : Dumbbell
								return (
									<Button
										key={option}
										type='button'
										variant={kind === option ? 'default' : 'outline'}
										aria-pressed={kind === option}
										className='gap-2'
										onClick={() => {
											setKind(option)
											setAmount(option === 'meal' ? '350' : '40')
										}}
									>
										<Icon aria-hidden='true' size={16} />
										{t[option]}
									</Button>
								)
							})}
						</div>
						<form
							className='mt-6 space-y-4'
							onSubmit={event => {
								event.preventDefault()
								const entry = {
									id: crypto.randomUUID(),
									kind,
									amount: Number(amount)
								}
								setEntries(previous => [...previous, entry])
							}}
						>
							<h2 className='font-semibold'>{t.review}</h2>
							<label className='block space-y-2 text-sm font-medium'>
								<span>{amountLabel}</span>
								<input
									type='number'
									inputMode='numeric'
									min={1}
									max={kind === 'meal' ? 2000 : 300}
									required
									value={amount}
									onChange={event => setAmount(event.target.value)}
									className='block w-full rounded-md border border-input bg-background px-3 py-2'
								/>
							</label>
							<Button type='submit'>{t.save}</Button>
						</form>
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<BookOpen size={18} aria-hidden='true' /> {t.diary}
						</CardTitle>
						{entries.length === 0 && (
							<CardDescription>{t.empty}</CardDescription>
						)}
					</CardHeader>
					<CardContent>
						<ul aria-live='polite' className='divide-y'>
							{entries.map(entry => (
								<li
									key={entry.id}
									className='flex items-center justify-between gap-2 py-2 text-sm'
								>
									<div>
										<p className='font-medium'>{t[entry.kind]}</p>
										<p className='text-muted-foreground'>
											{entry.amount}{' '}
											{entry.kind === 'meal' ? t.grams : t.minutes}
										</p>
									</div>
									<Button
										type='button'
										variant='ghost'
										size='sm'
										onClick={() =>
											setEntries(previous =>
												previous.filter(item => item.id !== entry.id)
											)
										}
									>
										{t.undo}
									</Button>
								</li>
							))}
						</ul>
					</CardContent>
				</Card>
			</div>
			<div className='mt-8'>
				<GetStartedButton />
			</div>
		</section>
	)
}
