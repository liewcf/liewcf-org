import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectLiveUrl } from './lib/project-schema';

const githubRepositoryUrl = z.url().refine((value) => {
	const pathname = URL.parse(value)?.pathname;
	if (!pathname) return false;
	return /^\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(pathname)
		&& value === `https://github.com${pathname}`;
}, 'Use a canonical HTTPS GitHub repository URL.');

const publicUploadUrl = z
	.string()
	.refine((value) => value.startsWith('/uploads/') && !value.includes('..'), 'Use a stable public /uploads/ URL.');

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: z
		.object({
			title: z.string().min(1),
			summary: z.string().min(1),
			repositoryUrl: githubRepositoryUrl.optional(),
			categories: z.array(z.string().min(1)).min(1),
			featured: z.boolean(),
			featuredOrder: z.number().int().positive().optional(),
			draft: z.boolean(),
			status: z.string().min(1).optional(),
			liveUrl: projectLiveUrl.optional(),
			coverImage: publicUploadUrl.optional(),
			coverAlt: z.string().min(1).optional(),
		})
		.refine((project) => !project.featured || project.repositoryUrl, {
			path: ['repositoryUrl'], message: 'Featured Projects require a public GitHub repository URL.',
		})
		.refine((project) => !project.featured || project.featuredOrder !== undefined, {
			path: ['featuredOrder'], message: 'Featured Projects require an explicit featuredOrder.',
		})
		.refine((project) => project.featured || project.featuredOrder === undefined, {
			path: ['featuredOrder'], message: 'Non-featured Projects must not define featuredOrder.',
		}),
});

const updates = defineCollection({
	loader: glob({ base: './src/content/updates', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string().min(1),
		summary: z.string().min(1),
		publishedAt: z.coerce.date(),
		draft: z.boolean(),
		project: reference('projects'),
	}),
});

export const collections = { projects, updates };
