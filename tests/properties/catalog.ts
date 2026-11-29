// Executed as a static endpoint only in the disposable fixture build.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseFrontmatter } from 'astro/markdown';
import { getEntry } from 'astro:content';
import { collections } from '../../src/content.config';
import { selectUpdates, sortUpdates, type Update } from '../../src/lib/updates';
import { getProjectSlug, selectFeaturedProjects, sortProjects, type Project } from '../../src/lib/projects';

export async function GET() {
	const base = await getEntry('updates', 'acceptance-fixture');
	const project = await getEntry('projects', 'imagezoom');
	assert.ok(base && project);
	const { schema: updateSchema } = collections.updates;
	const { schema: projectSchema } = collections.projects;
	assert.ok(updateSchema && typeof updateSchema !== 'function');
	assert.ok(projectSchema && typeof projectSchema !== 'function');

	for (const [name, reason] of Object.entries({
		'missing-project': /project/i,
		'multiple-projects': /project/i,
		'nonexistent-project': /does not exist/,
		'published-draft-project': /must reference a published Project/,
		'empty-draft-body': /non-empty Markdown body/,
	})) {
		const { frontmatter, content } = parseFrontmatter(await readFile(`tests/fixtures/updates/${name}.md`, 'utf8'));
		await assert.rejects(async () => {
			const data = await updateSchema.parseAsync(frontmatter);
			await selectUpdates([{ ...base, data, body: content }], true);
		}, reason, name);
	}

	for (const draft of [false, true]) {
		for (const target of ['imagezoom', 'draft-preview', 'missing']) {
			for (const body of ['text', '  \n\t']) {
				const update: Update = { ...base, body, data: { ...base.data, draft, project: { collection: 'projects', id: target } } };
				for (const publishedOnly of [false, true]) {
					const result = selectUpdates([update], publishedOnly);
					if (!body.trim() || target === 'missing' || (!draft && target === 'draft-preview')) {
						await assert.rejects(result, /non-empty Markdown body|does not exist|published Project/);
					} else {
						assert.deepEqual(await result, publishedOnly && draft ? [] : [update]);
					}
				}
			}
		}
	}

	for (const owner of ['Owner', 'two-words']) {
		for (const repo of ['Repo', 'repo_name', 'tool.js']) {
			const canonical = `https://github.com/${owner}/${repo}`;
			for (const repositoryUrl of [canonical, canonical + '/', canonical + '?q', canonical + '#x',
				canonical.replace('github.com/', 'github.com//'), canonical.replace('https:', 'http:'), 'malformed']) {
				const data: Project['data'] = { ...project.data, repositoryUrl };
				assert.equal(projectSchema.safeParse(data).success, repositoryUrl === canonical, repositoryUrl);
			}
			const entry: Project = { ...project, id: repo, data: { ...project.data, repositoryUrl: canonical } };
			assert.equal(getProjectSlug(entry), repo);
			assert.throws(() => getProjectSlug({ ...entry, id: 'wrong' }), /must match/);
		}
	}
	const entries = [1, 2, 3].map((rank) => ({
		...project, id: String(rank), data: { ...project.data, featuredOrder: rank },
	}));
	for (const first of entries) {
		const rest = entries.filter((entry) => entry !== first);
		for (const order of [[first, ...rest], [first, ...rest.reverse()]]) {
			assert.deepEqual(sortProjects(order), entries);
		}
	}
	const featured = { ...project, data: { ...project.data, title: 'Z', featuredOrder: Number.MAX_SAFE_INTEGER } };
	const ordinary = { ...project, data: { ...project.data, title: 'A', featured: false, featuredOrder: undefined } };
	assert.deepEqual(sortProjects([ordinary, featured]), [featured, ordinary]);
	assert.deepEqual(selectFeaturedProjects([ordinary, featured]), [featured]);
	assert.throws(() => selectFeaturedProjects([featured, featured]), /unique featuredOrder/);
	for (const featured of [false, true]) {
		for (const repositoryUrl of ['https://github.com/liewcf/imagezoom', undefined]) {
			for (const featuredOrder of [undefined, 0, -1, 1, 1.5]) {
				const data: Project['data'] = { ...project.data, featured, repositoryUrl, featuredOrder };
				const valid: boolean = featured ? Boolean(repositoryUrl) && featuredOrder === 1 : featuredOrder === undefined;
				assert.equal(projectSchema.safeParse(data).success, valid, JSON.stringify(data));
			}
		}
	}
	for (const leftDay of [1, 2]) {
		for (const rightDay of [1, 2]) {
			const left: Update = { ...base, data: { ...base.data, title: 'A', publishedAt: new Date(Date.UTC(2026, 0, leftDay)) } };
			const right: Update = { ...base, data: { ...base.data, title: 'B', publishedAt: new Date(Date.UTC(2026, 0, rightDay)) } };
			const expected: Update[] = leftDay >= rightDay ? [left, right] : [right, left];
			assert.deepEqual(sortUpdates([left, right]), expected);
			assert.deepEqual(sortUpdates([right, left]), expected);
		}
	}
	return new Response('passed');
}
