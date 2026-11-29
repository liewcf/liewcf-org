import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export function getProjectSlug(project: Project): string {
	if (!project.data.repositoryUrl) return project.id;

	const repositoryName = new URL(project.data.repositoryUrl).pathname.split('/').at(-1);

	if (project.id !== repositoryName) {
		throw new Error(
			`Project content file "${project.id}" must match its GitHub repository name "${repositoryName}".`,
		);
	}

	return project.id;
}

export function sortProjects(projects: Project[]): Project[] {
	return [...projects].sort((left, right) => {
		const leftOrder = left.data.featuredOrder ?? Infinity;
		const rightOrder = right.data.featuredOrder ?? Infinity;

		return leftOrder - rightOrder || left.data.title.localeCompare(right.data.title);
	});
}

export function selectFeaturedProjects(projects: Project[]): Project[] {
	const featured = projects.filter((project) => project.data.featured);
	const usedOrders = new Set<number>();

	for (const project of featured) {
		const order = project.data.featuredOrder;

		if (order === undefined || usedOrders.has(order)) {
			throw new Error('Published featured Projects require unique featuredOrder values.');
		}

		usedOrders.add(order);
	}
	return featured;
}

export async function getVisibleProjects(publishedOnly = import.meta.env.PROD): Promise<Project[]> {
	const projects = await getCollection('projects');
	const visibleProjects = publishedOnly
		? projects.filter((project) => !project.data.draft)
		: projects;

	return sortProjects(visibleProjects);
}

export async function getPublishedProjects(): Promise<Project[]> {
	return getVisibleProjects(true);
}

export async function getPublishedFeaturedProjects(): Promise<Project[]> {
	return selectFeaturedProjects(await getPublishedProjects());
}

export function getProjectCategories(projects: Project[]): string[] {
	return [...new Set(projects.flatMap((project) => project.data.categories))];
}
