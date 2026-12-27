import { type MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
	const origin = 'https://www.tracky.fit'
	const languages = {
		en: `${origin}/`,
		es: `${origin}/es`,
		'x-default': `${origin}/`
	}

	return [languages.en, languages.es].map(url => ({
		url,
		alternates: { languages }
	}))
}
