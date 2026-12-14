// Librerías.
import type {ImageMetadata} from 'astro';

/*
 * Representa una tecnología o herramienta del stack de desarrollo.
 * Se usa en las etiquetas de las tarjetas de proyectos.
 */
export interface Tech {
	name: string;
	color: string;
}

/*
 * Representa un proyecto del portafolio. Se usa en `Projects.astro` para
 * definir la lista de proyectos y en `ProjectCard.astro` como propiedades
 * de la tarjeta.
 */
export interface Project {
	title: string;
	description: string;
	github?: string;
	image: ImageMetadata;
	imageAlt: string;
	tags: Tech[];
}
