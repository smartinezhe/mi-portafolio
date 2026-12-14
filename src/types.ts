// Librerías.
import type {ImageMetadata} from 'astro';

/*
 * Representa una tecnología o herramienta del stack de desarrollo.
 * Se usa tanto en la sección "Acerca de Mí" (stack agrupado por categoría)
 * como en las tarjetas de proyectos (etiquetas de stack utilizado).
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
