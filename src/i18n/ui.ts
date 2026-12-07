// show default language
export const showDefaultLang = false;

export const languages = {
	en: 'English',
	es: 'Español'
};

export const defaultLang = 'es';

export const ui = {
	en: {
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.about': 'About',
		'nav.twitter': 'Twitter',
		'post.lastUpdated': 'Last updated on',
		'home.skills': 'Skills',
		'home.skillsLearning': "Skills I'm learning",
		'home.education': 'Education',
		'home.projects': 'Projects'
	},
	es: {
		'nav.home': 'Inicio',
		'nav.blog': 'Blog',
		'nav.about': 'Acerca de',
		'post.lastUpdated': 'Última actualización el',
		'home.skills': 'Habilidades',
		'home.skillsLearning': 'Habilidades en las que estoy trabajando',
		'home.education': 'Formación',
		'home.projects': 'Proyectos'
	}
} as const;
