'use client'

import { useState } from 'react'
import {
	ArrowUpRight,
	Check,
	Dumbbell,
	Flame,
	RotateCcw,
	Sparkles,
	Utensils
} from 'lucide-react'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { type Locale } from '~/i18n-config'

const samples = {
	meal: {
		name: ['Chicken, rice and beans', 'Pollo, arroz y habichuelas'],
		prompt: [
			'I had chicken, rice and beans for lunch.',
			'Almorcé pollo, arroz y habichuelas.'
		],
		amount: 350,
		max: 2000,
		unit: 'g'
	},
	workout: {
		name: ['Strength training', 'Entrenamiento de fuerza'],
		prompt: [
			'I did 40 minutes of strength training.',
			'Entrené fuerza durante 40 minutos.'
		],
		amount: 40,
		max: 300,
		unit: 'min'
	}
}

type Kind = keyof typeof samples
type Entry = { id: number; kind: Kind; amount: number }

const initialEntries: Entry[] = [{ id: 0, kind: 'meal', amount: 180 }]
const calories = (grams: number) => Math.round(grams * 1.55)

export function LogDemo({ locale }: { locale: Locale }) {
	const es = locale === 'es'
	const index = es ? 1 : 0
	const [kind, setKind] = useState<Kind>('meal')
	const [reviewing, setReviewing] = useState(false)
	const [amount, setAmount] = useState('350')
	const [entries, setEntries] = useState(initialEntries)
	const [nextId, setNextId] = useState(1)
	const [status, setStatus] = useState('')
	const sample = samples[kind]
	const value = Number(amount)
	const valid = Number.isInteger(value) && value > 0 && value <= sample.max
	const totalCalories = entries.reduce(
		(total, entry) =>
			total + (entry.kind === 'meal' ? calories(entry.amount) : 0),
		0
	)
	const minutes = entries.reduce(
		(total, entry) => total + (entry.kind === 'workout' ? entry.amount : 0),
		0
	)
	const format = new Intl.NumberFormat(locale)

	const selectSample = (selection: Kind) => {
		setKind(selection)
		setAmount(String(samples[selection].amount))
		setReviewing(false)
	}

	return (
		<div className='overflow-hidden rounded-[1.5rem] border border-border bg-card text-card-foreground shadow-2xl shadow-emerald-950/10'>
			<header className='flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6'>
				<div className='flex items-center gap-2 text-sm font-semibold'>
					<span className='grid size-7 place-items-center rounded-lg bg-emerald-700 text-white dark:bg-emerald-300 dark:text-emerald-950'>
						<Sparkles aria-hidden='true' size={14} />
					</span>
					{es ? 'Prueba interactiva' : 'Interactive demo'}
				</div>
				<Button
					type='button'
					size='sm'
					variant='ghost'
					className='gap-2 text-muted-foreground'
					onClick={() => {
						selectSample('meal')
						setEntries(initialEntries)
						setStatus(es ? 'Demo reiniciada.' : 'Demo reset.')
					}}
				>
					<RotateCcw aria-hidden='true' size={14} />
					{es ? 'Reiniciar' : 'Reset'}
				</Button>
			</header>
			<div className='grid sm:grid-cols-[1.05fr_1fr]'>
				<section
					className='min-w-0 space-y-4 p-4 sm:p-6'
					aria-label={es ? 'Registro de ejemplo' : 'Sample logging'}
				>
					<h2 className='text-base font-semibold'>
						{es ? 'Registra con tus palabras' : 'Log it in your own words'}
					</h2>
					<div className='grid grid-cols-2 gap-2'>
						{(['meal', 'workout'] as const).map(option => {
							const Icon = option === 'meal' ? Utensils : Dumbbell
							return (
								<Button
									key={option}
									type='button'
									variant='outline'
									aria-pressed={kind === option}
									className='gap-2 aria-pressed:border-emerald-600 aria-pressed:bg-emerald-50 aria-pressed:text-emerald-900 dark:aria-pressed:bg-emerald-950 dark:aria-pressed:text-emerald-200'
									onClick={() => selectSample(option)}
								>
									<Icon aria-hidden='true' size={15} />
									{option === 'meal'
										? es
											? 'Comida'
											: 'Meal'
										: es
											? 'Ejercicio'
											: 'Workout'}
								</Button>
							)
						})}
					</div>
					<div className='rounded-2xl rounded-tr-sm bg-muted p-3 text-sm leading-relaxed'>
						{sample.prompt[index]}
					</div>
					{reviewing ? (
						<form
							className='space-y-3 rounded-xl border border-border p-3'
							onSubmit={event => {
								event.preventDefault()
								if (!valid) return
								setEntries(previous => [
									{ id: nextId, kind, amount: value },
									...previous
								])
								setNextId(previous => previous + 1)
								setReviewing(false)
								setStatus(
									es
										? 'Entrada añadida al diario.'
										: 'Entry added to the diary.'
								)
							}}
						>
							<p className='text-sm font-semibold'>{sample.name[index]}</p>
							<label className='block space-y-1 text-xs font-medium'>
								<span>
									{kind === 'meal'
										? es
											? 'Porción en gramos'
											: 'Portion in grams'
										: es
											? 'Duración en minutos'
											: 'Duration in minutes'}
								</span>
								<Input
									type='number'
									inputMode='numeric'
									min={1}
									max={sample.max}
									required
									value={amount}
									onChange={event => setAmount(event.target.value)}
								/>
							</label>
							{kind === 'meal' && valid && (
								<p className='text-xs text-muted-foreground'>
									~{format.format(calories(value))} kcal
								</p>
							)}
							<Button type='submit' disabled={!valid} className='w-full gap-2'>
								<Check aria-hidden='true' size={15} />
								{es ? 'Añadir al diario' : 'Add to diary'}
							</Button>
						</form>
					) : (
						<Button
							type='button'
							className='w-full gap-2'
							onClick={() => setReviewing(true)}
						>
							{es ? 'Revisar sugerencia' : 'Review suggestion'}
							<ArrowUpRight aria-hidden='true' size={16} />
						</Button>
					)}
					<p className='text-xs leading-relaxed text-muted-foreground'>
						{es
							? 'Ejemplos predefinidos. La prueba no requiere una cuenta.'
							: 'Preset examples. No account needed to try them.'}
					</p>
				</section>
				<section
					className='min-w-0 border-t border-border bg-muted/45 p-4 sm:border-l sm:border-t-0 sm:p-6'
					aria-label={es ? 'Diario de ejemplo' : 'Sample diary'}
				>
					<h2 className='text-base font-semibold'>
						{es ? 'Tu diario de hoy' : 'Your diary today'}
					</h2>
					<dl className='mb-4 mt-4 grid grid-cols-2 gap-2'>
						<div className='rounded-xl border bg-card p-2.5'>
							<dt className='text-xs text-muted-foreground'>
								{es ? 'Nutrición' : 'Nutrition'}
							</dt>
							<dd className='mt-1 flex items-center gap-1 text-sm font-semibold tabular-nums'>
								<Flame
									aria-hidden='true'
									size={14}
									className='shrink-0 text-emerald-700 dark:text-emerald-300'
								/>
								{format.format(totalCalories)} kcal
							</dd>
						</div>
						<div className='rounded-xl border bg-card p-2.5'>
							<dt className='text-xs text-muted-foreground'>
								{es ? 'Ejercicio' : 'Activity'}
							</dt>
							<dd className='mt-1 text-sm font-semibold tabular-nums'>
								{format.format(minutes)} min
							</dd>
						</div>
					</dl>
					<ul className='max-h-60 divide-y overflow-y-auto rounded-xl border bg-card px-3'>
						{entries.map(entry => {
							const Icon = entry.kind === 'meal' ? Utensils : Dumbbell
							const item = samples[entry.kind]
							return (
								<li
									key={entry.id}
									className='flex items-center gap-2 py-2.5 text-xs'
								>
									<Icon
										aria-hidden='true'
										size={14}
										className='shrink-0 text-muted-foreground'
									/>
									<div className='min-w-0 flex-1'>
										<p className='break-words font-medium'>
											{item.name[index]}
										</p>
										<p className='text-muted-foreground'>
											{format.format(entry.amount)} {item.unit}
										</p>
									</div>
									{entry.id !== 0 && (
										<Button
											type='button'
											size='sm'
											variant='ghost'
											className='h-8 px-1.5 text-xs'
											onClick={() => {
												setEntries(previous =>
													previous.filter(row => row.id !== entry.id)
												)
												setStatus(es ? 'Entrada eliminada.' : 'Entry removed.')
											}}
										>
											{es ? 'Deshacer' : 'Undo'}
										</Button>
									)}
								</li>
							)
						})}
					</ul>
				</section>
			</div>
			<p role='status' className='sr-only'>
				{status}
			</p>
		</div>
	)
}
