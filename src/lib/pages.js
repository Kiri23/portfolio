export const email = 'christiannogueras94@gmail.com';

export const pages = [
	{ en: '/', es: '/inicio', labels: { en: 'Home', es: 'Inicio' }, icon: '○', currentIcon: '●' },
	{ en: '/about', es: '/perfil', labels: { en: 'Profile', es: 'Perfil' }, icon: '○', currentIcon: '●' },
	{ en: '/work', es: '/proyectos', labels: { en: 'Work', es: 'Proyectos' }, icon: '□', currentIcon: '■' },
	{ en: '/services', es: '/servicios', labels: { en: 'Services', es: 'Servicios' }, icon: '◇', currentIcon: '◆' },
	{ en: '/contact', es: '/contacto', labels: { en: 'Contact', es: 'Contacto' }, icon: '↗', currentIcon: '↗' }
];

export function language(path) {
	return pages.some(page => page.es === path) ? 'es' : 'en';
}
