import type {Tech} from './types';

/*
 * Catálogo único de tecnologías. Para agregar una nueva, se define aquí
 * y luego es usada en los tags de cada proyecto (`Projects.astro`).
 */
export const TECHS = {
	TAILWIND: {name: 'Tailwind CSS', color: '#38BDF8'},
	MYSQL: {name: 'MySQL', color: '#00BBA7'},
	LARAVEL: {name: 'Laravel', color: '#FF2D20'},
	FILAMENT: {name: 'Filament', color: '#EFAF5D'},
	LIVEWIRE: {name: 'Livewire', color: '#FB70A9'},
} as const satisfies Record<string, Tech>;
