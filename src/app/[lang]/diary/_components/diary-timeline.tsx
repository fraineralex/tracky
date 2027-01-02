'use client'

import { type DiaryEntry, type EntryType } from '~/types/diary'
import { TimelineEntry } from './timeline-entry'
import { Header } from './header'
import { type DailyUserStats } from '~/types'
import { DailySummary } from './daily-summary'
import { useSearchParams } from 'next/navigation'
import React from 'react'
import { useDictionary } from '~/components/providers/dictionary-provider'

export function DiaryTimeline({
	diaryEntries,
	userDailyResume
}: {
	diaryEntries: DiaryEntry[]
	userDailyResume: Record<string, DailyUserStats>
}) {
	const { dictionary, locale } = useDictionary()
	const searchParams = useSearchParams()
	const dateLabel = new Intl.DateTimeFormat(locale, {
		dateStyle: 'long',
		timeZone: 'UTC'
	})
	const displayDate = (date: Date) => dateLabel.format(date)
	const [selectedDate, setSelectedDate] = React.useState<string>('all')
	const [selectedDiaryGroup, setSelectedDiaryGroup] =
		React.useState<string>('all')
	const [selectedEntries, setSelectedEntries] = React.useState<EntryType[]>(
		(searchParams.get('entries')?.split(',') as EntryType[]) || [
			'meal',
			'exercise',
			'food',
			'updates'
		]
	)

	const updateEntries = ['weight', 'goal', 'activity', 'fat', 'height']
	const filteredEntries = diaryEntries.filter(
		entry =>
			(selectedEntries.includes(entry.type) ||
				(selectedEntries.includes('updates') &&
					updateEntries.includes(entry.type))) &&
			(selectedDate === 'all' ||
				entry.createdAt.toISOString().slice(0, 10) === selectedDate) &&
			(selectedDiaryGroup === 'all' || entry.diaryGroup === selectedDiaryGroup)
	)

	const groupedEntries = filteredEntries.reduce(
		(groups, entry) => {
			const date = entry.createdAt.toISOString().slice(0, 10)
			const bucket = (groups[date] ??= [])
			bucket.push(entry)
			return groups
		},
		{} as Record<string, DiaryEntry[]>
	)

	const availableDates = [
		...new Set(diaryEntries.map(e => e.createdAt.toISOString().slice(0, 10)))
	]

	return (
		<div className='space-y-8'>
			<Header
				availableDates={availableDates}
				formatDate={date => displayDate(new Date(date))}
				selectedTypes={selectedEntries}
				setSelectedDate={setSelectedDate}
				setSelectedDiaryGroup={setSelectedDiaryGroup}
				setSelectedTypes={setSelectedEntries}
			/>
			{Object.entries(groupedEntries).map(([date, dateEntries]) => (
				<div key={date} className='overflow-hidden rounded-lg shadow-md'>
					<div className='flex items-center px-6 py-4'>
						<div className='h-px flex-grow bg-foreground'></div>
						<h3 className='px-4 text-sm font-normal text-foreground'>
							{displayDate(new Date(date))}
						</h3>
						<div className='h-px flex-grow bg-foreground'></div>
					</div>
					<div className='divide-y'>
						{dateEntries.map((entry, index) => (
							<TimelineEntry key={index} entry={entry} />
						))}
					</div>
					{userDailyResume[date] &&
						(selectedEntries.includes('meal') ||
							selectedEntries.includes('exercise')) && (
							<div className='pt-2'>
								<DailySummary
									daySummary={userDailyResume[date]!}
									filter={selectedEntries}
								/>
							</div>
						)}
				</div>
			))}
			{diaryEntries.length > 0 && filteredEntries.length === 0 && (
				<div className='pt-10 text-center text-foreground'>
					{dictionary.diary.timeline.noEntriesFiltered}
				</div>
			)}
			{diaryEntries.length === 0 && (
				<div className='pt-10 text-center text-foreground'>
					{dictionary.diary.timeline.noEntriesYet}
				</div>
			)}
		</div>
	)
}
