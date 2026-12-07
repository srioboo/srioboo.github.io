import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, languages } from './ui';
import { useTranslatedPath } from './utils';

export type Lang = keyof typeof languages;

export function getLangFromSlug(slug: string): Lang {
	const [prefix] = slug.split('/');
	return prefix in languages && prefix !== defaultLang ? (prefix as Lang) : defaultLang;
}

export function stripLangPrefix(slug: string): string {
	const lang = getLangFromSlug(slug);
	return lang === defaultLang ? slug : slug.slice(lang.length + 1);
}

export async function getPostsByLang(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
	const posts = await getCollection('blog', (entry) => getLangFromSlug(entry.slug) === lang);
	return posts.sort((a, b) => a.data.pubDate.valueOf() - b.data.pubDate.valueOf());
}

export async function getTranslationHref(
	basename: string,
	targetLang: Lang
): Promise<string | null> {
	const targetSlug = targetLang === defaultLang ? basename : `${targetLang}/${basename}`;
	const posts = await getCollection('blog', (entry) => entry.slug === targetSlug);
	if (posts.length === 0) return null;
	return useTranslatedPath(targetLang)(`/blog/${basename}/`);
}
