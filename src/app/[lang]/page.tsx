import { LogDemo } from '~/components/landing/log-demo'
import { buttonVariants } from '~/components/ui/button'
import { type Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, CalendarDays, Dumbbell, Utensils } from 'lucide-react'
import { GetStartedButton } from '~/components/landing/get-started'
import { pathWithLocale, type Locale } from '~/i18n-config'

const copy = {
	en: {
		intro:
			'Tell Tracky what you ate or how you trained. Keep meals, workouts and nutrition trends together in your daily diary.',
		chat: 'Log it in your own words',
		chatBody:
			'Describe a meal or workout in chat and use AI to help fill in the details.',
		manual: 'Log entries manually',
		manualBody:
			'Add meals and workouts yourself when you already know the details.',
		diary: 'See it all in your diary',
		diaryBody:
			'Review what you logged and follow your nutrition and activity over time.',
		repo: 'Source code',
		contact: 'Contact',
		privacy: 'Privacy'
	},
	es: {
		intro:
			'Cuéntale a Tracky qué comiste o cómo entrenaste. Reúne tus comidas, rutinas y tendencias de nutrición en tu diario.',
		chat: 'Registra con tus propias palabras',
		chatBody:
			'Describe una comida o un entrenamiento en el chat y usa la IA para completar los detalles.',
		manual: 'Añade entradas manualmente',
		manualBody:
			'Registra tus comidas y entrenamientos directamente cuando ya sepas los detalles.',
		diary: 'Revisa todo en tu diario',
		diaryBody:
			'Consulta tus registros y sigue tu nutrición y actividad a lo largo del tiempo.',
		repo: 'Código fuente',
		contact: 'Contacto',
		privacy: 'Privacidad'
	}
}

export async function generateMetadata({
	params
}: {
	params: Promise<{ lang: Locale }>
}): Promise<Metadata> {
	const { lang } = await params
	const spanish = lang === 'es'
	const origin = 'https://www.tracky.fit'
	const languages = {
		en: `${origin}/`,
		es: `${origin}/es`,
		'x-default': `${origin}/`
	}
	const canonical = spanish ? languages.es : languages.en
	const title = spanish
		? 'Diario de comidas y entrenamientos'
		: 'Meal and workout diary'
	const description = spanish ? copy.es.intro : copy.en.intro

	return {
		title,
		description,
		alternates: { canonical, languages },
		openGraph: {
			title: `${title} | Tracky`,
			description,
			url: canonical,
			locale: spanish ? 'es' : 'en',
			type: 'website',
			images: [`${origin}/og.webp`]
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [`${origin}/og.webp`]
		}
	}
}

export default async function HomePage({
	params
}: {
	params: Promise<{ lang: Locale }>
}) {
	const { lang } = await params
	const es = lang === 'es'
	const t = es ? copy.es : copy.en
	const features = [
		{ Icon: Utensils, title: t.chat, body: t.chatBody },
		{ Icon: Dumbbell, title: t.manual, body: t.manualBody },
		{ Icon: CalendarDays, title: t.diary, body: t.diaryBody }
	]
	return (
		<div className='mx-auto w-full min-w-0 max-w-6xl pt-5 sm:pt-8'>
			<section className='relative isolate overflow-hidden rounded-[2rem] bg-[#eff6e9] px-3 pb-4 pt-12 text-center dark:bg-[#13251e] sm:px-10 sm:pb-10 sm:pt-16 lg:pt-20'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,#dcebc7,transparent_65%)] opacity-80 dark:bg-[radial-gradient(ellipse_at_50%_0%,#254635,transparent_65%)]'
				/>
				<h1 className='mx-auto max-w-4xl font-serif text-[clamp(2.65rem,7vw,6rem)] font-medium leading-[0.99] tracking-[-0.055em] text-[#172f26] dark:text-emerald-50'>
					{es ? 'Registra tu día.' : 'Log your day.'}
					<br />
					<span className='text-[#366744] dark:text-[#b8de9b]'>
						{es ? 'Mira tu progreso.' : 'See your progress.'}
					</span>
				</h1>
				<p className='mx-auto mt-5 max-w-xl text-pretty px-2 text-base leading-relaxed text-[#365143] dark:text-emerald-100/80 sm:text-lg'>
					{t.intro}
				</p>
				<div className='mt-6 flex flex-wrap justify-center gap-3'>
					<GetStartedButton />
					<a
						href='#demo'
						className={buttonVariants({
							variant: 'outline',
							className: 'h-12 gap-2 rounded-full px-5'
						})}
					>
						{es ? 'Probar un registro' : 'Try a sample entry'}
						<ArrowDown aria-hidden='true' size={16} />
					</a>
				</div>
				<div
					id='demo'
					tabIndex={-1}
					className='mx-auto mt-8 max-w-3xl scroll-mt-5 text-left sm:mt-10'
				>
					<LogDemo locale={lang} />
				</div>
			</section>
			<section className='px-2 py-14 sm:px-8 sm:py-20'>
				<h2 className='max-w-2xl text-pretty font-serif text-4xl font-medium tracking-tight sm:text-5xl'>
					{es
						? 'Comidas, entrenamientos y progreso en un diario.'
						: 'Meals, workouts, and progress in one diary.'}
				</h2>
				<div className='mt-8 grid gap-3 md:grid-cols-3'>
					{features.map(({ Icon, title, body }) => (
						<article
							key={title}
							className='rounded-2xl border border-border bg-card p-5 sm:p-6'
						>
							<span className='grid size-10 place-items-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'>
								<Icon aria-hidden='true' size={19} />
							</span>
							<h3 className='mt-4 text-base font-semibold'>{title}</h3>
							<p className='mt-2 text-sm leading-relaxed text-muted-foreground'>
								{body}
							</p>
						</article>
					))}
				</div>
			</section>
			<section className='flex flex-wrap items-center justify-between gap-5 rounded-[1.5rem] bg-[#18372b] p-6 text-emerald-50 sm:p-9'>
				<h2 className='max-w-xl text-pretty font-serif text-3xl font-medium tracking-tight sm:text-4xl'>
					{es
						? 'Empieza con tu próxima comida o entrenamiento.'
						: 'Start with your next meal or workout.'}
				</h2>
				<GetStartedButton />
			</section>
			<footer className='mt-10 flex flex-wrap items-center justify-between gap-4 border-t px-2 py-6 text-sm'>
				<span className='font-serif text-lg font-bold'>tracky</span>
				<div className='flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground'>
					<a
						className='hover:text-foreground hover:underline'
						href='https://github.com/fraineralex/tracky'
					>
						{t.repo}
					</a>
					<a
						className='hover:text-foreground hover:underline'
						href='mailto:hi@tracky.fit'
					>
						{t.contact}
					</a>
					<Link
						className='hover:text-foreground hover:underline'
						href={pathWithLocale('/privacy', lang)}
					>
						{t.privacy}
					</Link>
				</div>
			</footer>
		</div>
	)
}
