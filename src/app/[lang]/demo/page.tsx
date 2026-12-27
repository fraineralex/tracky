import { type Metadata } from 'next'
import { LogDemo } from '~/components/landing/log-demo'
import { type Locale } from '~/i18n-config'

export const metadata: Metadata = { robots: { index: false, follow: true } }

export default async function DemoPage({
	params
}: {
	params: Promise<{ lang: Locale }>
}) {
	const { lang } = await params
	return <LogDemo locale={lang} />
}
