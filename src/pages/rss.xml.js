import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';
import { getLangFromSlug, stripLangPrefix } from '../i18n/content';
import { useTranslatedPath } from '../i18n/utils';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => {
			const lang = getLangFromSlug(post.slug);
			const basename = stripLangPrefix(post.slug);
			return {
				...post.data,
				link: useTranslatedPath(lang)(`/blog/${basename}/`)
			};
		})
	});
}
