export const email = 'christiannogueras94@gmail.com';

export const pages = [
	{
		en: '/', es: '/inicio', labels: { en: 'Home', es: 'Inicio' },
		iconPath: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z'
	},
	{
		en: '/about', es: '/perfil', labels: { en: 'About me', es: 'Sobre mí' },
		iconPath: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 6 0 0 1 16 0'
	},
	{
		en: '/services', es: '/servicios', labels: { en: 'Services', es: 'Servicios' },
		iconPath: 'M9 7V4h6v3M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM2 12q10 4 20 0M12 13v3'
	},
	{
		en: '/work', es: '/proyectos', labels: { en: 'Projects', es: 'Proyectos' },
		iconPath: 'M3 5q0-1 1-1h6l2 3h8q1 0 1 1v11q0 1-1 1H4q-1 0-1-1ZM3 10h18'
	},
	{
		en: '/contact', es: '/contacto', labels: { en: 'Contact', es: 'Contacto' },
		iconPath: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 7 9-7'
	}
];

export function language(path) {
	return pages.some(page => page.es === path) ? 'es' : 'en';
}
