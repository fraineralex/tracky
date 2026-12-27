import Link from 'next/link'
import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
	ArrowDown,
	BookOpen,
	Dumbbell,
	MessageSquare,
	Utensils
} from 'lucide-react'
import { GetStartedButton } from '~/components/landing/get-started'
import { pathWithLocale, type Locale } from '~/i18n-config'

const copy = {
	en: {
		title: 'Your meals and workouts, in one log.',
		intro:
			'Tell Tracky what you ate or how you trained. Keep meals, workouts and nutrition trends together in your daily diary.',
		preview: 'See an example',
		demo: 'Try the demo',
		example: 'Example diary',
		today: 'Today',
		prompt: 'I had chicken, rice and beans for lunch.',
		food: 'Chicken, rice and beans',
		workout: 'Strength training',
		duration: '40 min',
		nutrition: 'Nutrition so far',
		stepsTitle: 'From a quick log to a clearer week.',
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
		title: 'Tus comidas y entrenamientos, en un diario.',
		intro:
			'Cuéntale a Tracky qué comiste o cómo entrenaste. Reúne tus comidas, rutinas y tendencias de nutrición en tu diario.',
		preview: 'Ver un ejemplo',
		demo: 'Probar la demo',
		example: 'Diario de ejemplo',
		today: 'Hoy',
		prompt: 'Almorcé pollo, arroz y habichuelas.',
		food: 'Pollo, arroz y habichuelas',
		workout: 'Entrenamiento de fuerza',
		duration: '40 min',
		nutrition: 'Nutrición hasta ahora',
		stepsTitle: 'Cada registro te ayuda a entender tu semana.',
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
	const t = lang === 'es' ? copy.es : copy.en
	const features = [
		{ Icon: MessageSquare, title: t.chat, body: t.chatBody },
		{ Icon: Utensils, title: t.manual, body: t.manualBody },
		{ Icon: BookOpen, title: t.diary, body: t.diaryBody }
	]

	return (
		<div className='mx-auto w-full min-w-0 max-w-6xl py-8 md:py-12'>
			<section className='grid items-center gap-8 rounded-[2rem] bg-[#162e26] p-6 text-[#fbf8ed] sm:p-10 lg:grid-cols-[1fr,0.9fr] lg:p-14'>
				<div>
					<h1 className='max-w-xl text-pretty font-serif text-[clamp(2.35rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-tight'>
						{t.title}
					</h1>
					<p className='mt-5 max-w-md text-pretty text-base leading-relaxed text-[#e0e9da] sm:text-lg'>
						{t.intro}
					</p>
					<div className='mt-7 flex flex-wrap items-center gap-x-5 gap-y-3'>
						<GetStartedButton />
						<Link
							href={pathWithLocale('/demo', lang)}
							className='inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4'
						>
							{t.demo}
						</Link>
						<a
							href='#example'
							className='inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#d9f3a4] underline underline-offset-4'
						>
							{t.preview} <ArrowDown aria-hidden='true' size={16} />
						</a>
					</div>
				</div>

				<figure
					id='example'
					tabIndex={-1}
					className='relative isolate overflow-hidden rounded-3xl bg-[#a8bd94] px-3 pb-3 pt-28 text-[#172c22] sm:px-5 sm:pb-5 sm:pt-36'
				>
					<Image
						src='/home/banner.avif'
						alt=''
						fill
						sizes='(min-width: 1024px) 460px, 90vw'
						className='-z-10 object-cover object-top'
					/>
					<div className='rounded-2xl bg-[#fffdf4] p-4 shadow-lg sm:p-5'>
						<figcaption className='flex flex-wrap items-center justify-between gap-2'>
							<span className='font-serif text-2xl font-bold'>{t.today}</span>
							<span className='rounded-full bg-[#e6edda] px-3 py-1 text-xs font-semibold'>
								{t.example}
							</span>
						</figcaption>
						<p className='mt-4 flex items-start gap-2 rounded-xl bg-[#edf2e5] p-3 text-sm'>
							<MessageSquare
								aria-hidden='true'
								size={16}
								className='mt-0.5 shrink-0'
							/>{' '}
							{t.prompt}
						</p>
						<ul className='mt-2 divide-y divide-[#dedfd4] text-sm font-medium'>
							<li className='flex items-center gap-2 py-3'>
								<Utensils aria-hidden='true' size={16} className='shrink-0' />{' '}
								<span className='flex-1'>{t.food}</span>
								<span className='shrink-0'>545 kcal</span>
							</li>
							<li className='flex items-center gap-2 py-3'>
								<Dumbbell aria-hidden='true' size={16} className='shrink-0' />{' '}
								<span className='flex-1'>{t.workout}</span>
								<span className='shrink-0'>{t.duration}</span>
							</li>
						</ul>
						<div className='mt-2 flex flex-wrap justify-between gap-x-4 rounded-lg bg-[#d9edb3] p-3 text-sm font-semibold'>
							<span>{t.nutrition}</span>
							<span>545 kcal</span>
						</div>
					</div>
				</figure>
			</section>

			<section className='py-14 sm:px-8 sm:py-20'>
				<h2 className='max-w-2xl text-pretty font-serif text-3xl font-semibold tracking-tight sm:text-5xl'>
					{t.stepsTitle}
				</h2>
				<div className='mt-8 grid gap-6 md:grid-cols-3'>
					{features.map(({ Icon, title, body }) => (
						<article key={title} className='border-current/20 border-t pt-5'>
							<Icon
								aria-hidden='true'
								className='mb-4 text-green-700 dark:text-green-400'
							/>
							<h3 className='font-serif text-xl font-semibold'>{title}</h3>
							<p className='mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground'>
								{body}
							</p>
						</article>
					))}
				</div>
				<div className='mt-8'>
					<GetStartedButton />
					<Link
						href={pathWithLocale('/demo', lang)}
						className='inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4'
					>
						{t.demo}
					</Link>
				</div>
			</section>

			<footer className='flex flex-wrap items-center justify-between gap-4 border-t py-5 text-sm'>
				<span className='font-serif text-lg font-bold'>tracky</span>
				<div className='flex flex-wrap gap-5'>
					<a
						className='underline underline-offset-4'
						href='https://github.com/fraineralex/tracky'
					>
						{t.repo}
					</a>
					<a
						className='underline underline-offset-4'
						href='mailto:hi@tracky.fit'
					>
						{t.contact}
					</a>
					<Link
						className='underline underline-offset-4'
						href={pathWithLocale('/privacy', lang)}
					>
						{t.privacy}
					</Link>
				</div>
			</footer>
		</div>
	)
}
