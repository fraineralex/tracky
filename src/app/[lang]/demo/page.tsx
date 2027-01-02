import { type Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { LogDemo } from '~/components/landing/log-demo'
import { GetStartedButton } from '~/components/landing/get-started'
import { pathWithLocale, type Locale } from '~/i18n-config'

export const metadata: Metadata = { robots: { index: false, follow: true } }

export default async function DemoPage({
	params
}: {
	params: Promise<{ lang: Locale }>
}) {
	const { lang } = await params
	const es = lang === 'es'

	return (
		<section className='mx-auto w-full min-w-0 max-w-4xl py-8 sm:py-14'>
			<Link
				href={pathWithLocale('/', lang)}
				className='inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground'
			>
				<ArrowLeft aria-hidden='true' size={16} />
				{es ? 'Volver a Tracky' : 'Back to Tracky'}
			</Link>
			<h1 className='mt-5 max-w-2xl text-pretty font-serif text-4xl font-medium tracking-tight sm:text-6xl'>
				{es ? 'Haz tu primer registro.' : 'Make your first entry.'}
			</h1>
			<p className='mb-8 mt-3 max-w-lg text-muted-foreground'>
				{es
					? 'Elige un ejemplo, ajusta los detalles y mira cómo cambian los totales del diario.'
					: 'Pick an example, adjust the details, and see the diary totals update.'}
			</p>
			<LogDemo locale={lang} />
			<div className='mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6'>
				<p className='font-medium'>
					{es ? 'Listo para crear tu propio diario' : 'Start your own diary'}
				</p>
				<GetStartedButton />
			</div>
		</section>
	)
}
