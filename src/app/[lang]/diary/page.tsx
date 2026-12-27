import Link from 'next/link'
import { buttonVariants } from '~/components/ui/button'
import { type Metadata } from 'next'
import { Suspense } from 'react'
import { DiaryTimelineSkeletonUI } from './_components/skeletons'
import { DiaryTimelineData } from './_components/diary-timeline-data'
import { connection } from 'next/server'
import Footer from '~/components/layout/footer'
import { i18n, pathWithLocale, type Locale } from '~/i18n-config'

export const metadata: Metadata = {
	title: 'Diary'
}

function addDays(date: Date, days: number) {
	const next = new Date(date)
	next.setUTCDate(next.getUTCDate() + days)
	return next
}

function startOfWeek(date: Date) {
	const midnight = new Date(date.toISOString().slice(0, 10))
	return addDays(midnight, -((midnight.getUTCDay() + 6) % 7))
}

export default async function DiaryPage({
	searchParams,
	params
}: {
	searchParams: Promise<{ week?: string; entries?: string }>
	params: Promise<{ lang: Locale }>
}) {
	await connection()
	const { lang } = await params
	const locale = i18n.locales.includes(lang) ? lang : i18n.defaultLocale

	const query = await searchParams
	const today = new Date()
	const currentWeek = startOfWeek(today)
	const requestedWeek = /^\d{4}-\d{2}-\d{2}$/.test(query.week ?? '')
		? new Date(query.week!)
		: currentWeek
	const start = startOfWeek(
		requestedWeek <= currentWeek ? requestedWeek : currentWeek
	)
	const end = addDays(start, 7)
	const spanish = locale === 'es'
	const label = new Intl.DateTimeFormat(locale, {
		timeZone: 'UTC',
		month: 'short',
		day: 'numeric',
		year: 'numeric'
	}).formatRange(start, addDays(end, -1))
	const weekPath = (date: Date) => {
		const params = new URLSearchParams({
			week: date.toISOString().slice(0, 10)
		})
		if (typeof query.entries === 'string') params.set('entries', query.entries)
		return pathWithLocale('/diary', locale) + '?' + params.toString()
	}

	return (
		<section className='mx-auto min-h-screen w-full'>
			<div className='container mx-auto max-w-5xl px-4 py-8'>
				<div className='mb-6 flex flex-wrap items-end justify-between gap-4'>
					<div>
						<h1 className='font-serif text-3xl font-semibold'>
							{spanish ? 'Diario' : 'Diary'}
						</h1>
						<p className='mt-1 text-sm text-muted-foreground'>{label}</p>
					</div>
					<nav
						aria-label={spanish ? 'Semanas del diario' : 'Diary weeks'}
						className='flex flex-wrap gap-2'
					>
						<Link
							href={weekPath(addDays(start, -7))}
							className={buttonVariants({ variant: 'outline' })}
						>
							{spanish ? 'Semana anterior' : 'Previous week'}
						</Link>
						{end <= currentWeek && (
							<Link
								href={weekPath(end)}
								className={buttonVariants({ variant: 'outline' })}
							>
								{spanish ? 'Semana siguiente' : 'Next week'}
							</Link>
						)}
					</nav>
				</div>
				<Suspense fallback={<DiaryTimelineSkeletonUI />}>
					<DiaryTimelineData
						key={start.toISOString()}
						lang={locale}
						start={start}
						end={end}
					/>
				</Suspense>
			</div>
			<Footer className='fixed bottom-0 right-0 backdrop-blur-none' showAbout />
		</section>
	)
}
