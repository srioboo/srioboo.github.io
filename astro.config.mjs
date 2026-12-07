import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
	site: 'https://srioboo.github.io/',
	integrations: [
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: 'es',
				locales: { es: 'es-ES', en: 'en-US' }
			}
		}),
		tailwindcss(),
		svelte()
	]
});
