import { type Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { type Locale } from '~/i18n-config'

const copy = {
	en: {
		title: 'Your data in Tracky',
		intro:
			'How Tracky uses the information you provide and how you can manage it.',
		sections: [
			[
				'Account and diary',
				'Clerk handles sign-in. Tracky stores profile details and the meals, exercises, and goals you record so you can view them when signed in.'
			],
			[
				'AI and photos',
				'When you use AI logging, Tracky sends the text or image you submit to Google Gemini for processing. You can use the manual forms to log meals and workouts without sending a photo.'
			],
			[
				'Chat history',
				'Chat messages and attached images are stored in this browser. Use Clear history in the chat menu to remove the conversation stored for your account on this device. Clearing chat history does not remove saved diary entries.'
			],
			[
				'Site analytics',
				'Tracky uses Vercel Analytics and Speed Insights to measure usage and website performance.'
			]
		],
		contact:
			'For questions about your data, or to request a copy or deletion, contact'
	},
	es: {
		title: 'Tus datos en Tracky',
		intro:
			'Cómo usa Tracky la información que compartes y cómo puedes gestionarla.',
		sections: [
			[
				'Cuenta y diario',
				'Clerk gestiona el inicio de sesión. Tracky guarda los datos del perfil y las comidas, los entrenamientos y las metas que registras para que puedas consultarlos al iniciar sesión.'
			],
			[
				'IA y fotos',
				'Cuando usas el registro con IA, Tracky envía el texto o la imagen que adjuntas a Google Gemini para que lo procese. Puedes usar los formularios manuales para registrar comidas y entrenamientos sin enviar fotos.'
			],
			[
				'Historial del chat',
				'Los mensajes y las imágenes adjuntas se guardan en este navegador. Usa Borrar historial en el menú del chat para eliminar la conversación guardada para tu cuenta en este dispositivo. Borrar el chat no elimina las entradas guardadas en tu diario.'
			],
			[
				'Analítica del sitio',
				'Tracky usa Vercel Analytics y Speed Insights para medir el uso y el rendimiento del sitio.'
			]
		],
		contact:
			'Si tienes preguntas sobre tus datos o quieres solicitar una copia o su eliminación, escribe a'
	}
}

type PageProps = { params: Promise<{ lang: Locale }> }

export async function generateMetadata({
	params
}: PageProps): Promise<Metadata> {
	const { lang } = await params
	const t = lang === 'es' ? copy.es : copy.en
	return { title: t.title, description: t.intro }
}

export default async function PrivacyPage({ params }: PageProps) {
	const { lang } = await params
	const t = lang === 'es' ? copy.es : copy.en

	return (
		<section className='mx-auto w-full max-w-3xl space-y-6 py-10 sm:py-16'>
			<header>
				<h1 className='font-serif text-4xl font-semibold tracking-tight sm:text-5xl'>
					{t.title}
				</h1>
				<p className='mt-3 max-w-xl text-muted-foreground'>{t.intro}</p>
			</header>
			{t.sections.map(([title, body]) => (
				<Card key={title}>
					<CardHeader>
						<CardTitle>{title}</CardTitle>
					</CardHeader>
					<CardContent className='text-sm leading-relaxed text-muted-foreground'>
						{body}
					</CardContent>
				</Card>
			))}
			<p className='px-1 text-sm text-muted-foreground'>
				{t.contact}{' '}
				<a
					className='font-medium text-foreground underline underline-offset-4'
					href='mailto:hi@tracky.fit'
				>
					hi@tracky.fit
				</a>
				.
			</p>
		</section>
	)
}
