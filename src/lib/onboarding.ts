/** Reads the onboarding flag from a Clerk session token. Pure: no I/O. */
export function onboardingClaimValue(
	sessionClaims: unknown
): boolean | undefined {
	if (typeof sessionClaims !== 'object' || sessionClaims === null) {
		return undefined
	}
	if (!('metadata' in sessionClaims)) return undefined

	const metadata = sessionClaims.metadata
	if (typeof metadata !== 'object' || metadata === null) return undefined
	if (!('onboardingCompleted' in metadata)) return undefined

	const value = metadata.onboardingCompleted
	if (value === true || value === 'true') return true
	if (value === false || value === 'false') return false
	return undefined
}

export function encodeOnboardingHeight(
	whole: number,
	fraction: number,
	unit: 'cm' | 'ft' | 'm'
) {
	if (unit === 'ft') return Number(`${whole}.${fraction}`)
	const centimeters = unit === 'cm' ? whole : whole * 100 + fraction
	const inches = Math.round(centimeters / 2.54)
	return Number(`${Math.floor(inches / 12)}.${inches % 12}`)
}
