'use client'

import {
	ClerkLoaded,
	ClerkLoading,
	SignedIn,
	SignedOut,
	SignInButton
} from '@clerk/nextjs'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { pathWithLocale } from '~/i18n-config'
import { useDictionary } from '../providers/dictionary-provider'
import { Button } from '../ui/button'

const buttonClass =
	'h-12 gap-2 rounded-full bg-[#d9f3a4] px-5 font-semibold text-[#162e26] hover:bg-[#ecf9cd] focus-visible:ring-offset-[#162e26]'

export function GetStartedButton() {
	const { dictionary, locale } = useDictionary()
	const label = dictionary.landing.hero.getStarted
	const dashboard = pathWithLocale('/dashboard', locale)

	return (
		<>
			<ClerkLoading>
				<Button type='button' disabled className={buttonClass}>
					{label}
				</Button>
			</ClerkLoading>
			<ClerkLoaded>
				<SignedOut>
					<SignInButton fallbackRedirectUrl={dashboard}>
						<Button type='button' className={buttonClass}>
							{label} <ArrowRight aria-hidden='true' size={16} />
						</Button>
					</SignInButton>
				</SignedOut>
				<SignedIn>
					<Button asChild className={buttonClass}>
						<Link href={dashboard}>
							{dictionary.landing.hero.dashboard}{' '}
							<ArrowRight aria-hidden='true' size={16} />
						</Link>
					</Button>
				</SignedIn>
			</ClerkLoaded>
		</>
	)
}
